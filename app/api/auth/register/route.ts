
import { NextRequest, NextResponse } from "next/server";
import { requireSameOrigin } from "@/lib/api/requireSameOrigin";
import { getCollections } from "@/lib/db/collections";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { setSessionCookie } from "@/lib/auth/cookie";
import { checkRateLimit } from "@/lib/auth/rateLimit";
import {
  readJsonBody,
  SMALL_JSON_LIMIT,
} from "@/lib/api/readJsonBody";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGISTER_LIMIT = 5;
const REGISTER_WINDOW_MS = 60 * 60 * 1000;

function registerResponse(body: unknown, init?: ResponseInit) {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", "no-store");
  return NextResponse.json(body, { ...init, headers });
}

export async function POST(request: NextRequest) {
  const originError = requireSameOrigin(request);

  if (originError) {
    return originError;
  }

  try {
    const parsedBody = await readJsonBody(request, SMALL_JSON_LIMIT);

    if (!parsedBody.success) {
      return registerResponse(
        { success: false, message: parsedBody.message },
        { status: parsedBody.status }
      );
    }

    if (
      !parsedBody.data ||
      typeof parsedBody.data !== "object" ||
      Array.isArray(parsedBody.data)
    ) {
      return registerResponse(
        { success: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const body = parsedBody.data as Record<string, unknown>;

    const displayName =
      typeof body.displayName === "string"
        ? body.displayName.trim()
        : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string" ? body.password : "";

    if (!displayName || displayName.length > 60) {
      return registerResponse(
        { success: false, message: "Enter a valid display name." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return registerResponse(
        { success: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (password.length < 8 || password.length > 72) {
      return registerResponse(
        { success: false, message: "Password must be 8–72 characters." },
        { status: 400 }
      );
    }

    const rateLimit = await checkRateLimit(
      `register:${email}`,
      REGISTER_LIMIT,
      REGISTER_WINDOW_MS
    );

    if (!rateLimit.allowed) {
      return registerResponse(
        {
          success: false,
          message: "Too many registration attempts. Please try again later.",
          retryAfterSeconds: rateLimit.retryAfterSeconds,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    const { users } = await getCollections();

    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return registerResponse(
        {
          success: false,
          message: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    const now = new Date();
    const passwordHash = await hashPassword(password);

    const result = await users.insertOne({
      displayName,
      email,
      passwordHash,
      role: "user",
      status: "active",
      emailVerifiedAt: null,
      createdAt: now,
      updatedAt: now,
    });

    let token: string;

    try {
      token = await createSession(result.insertedId.toString());
    } catch (sessionError) {
      await users.deleteOne({ _id: result.insertedId });
      throw sessionError;
    }

    const response = registerResponse(
      {
        success: true,
        message: "MoonWave account created successfully.",
        user: {
          id: result.insertedId.toString(),
          displayName,
          email,
          role: "user",
        },
      },
      { status: 201 }
    );

    setSessionCookie(response, token);
    return response;
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return registerResponse(
        {
          success: false,
          message: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    console.error("Registration error:", error);

    return registerResponse(
      { success: false, message: "Unable to create your account." },
      { status: 500 }
    );
  }
}
