
import { NextRequest, NextResponse } from "next/server";
import { requireSameOrigin } from "@/lib/api/requireSameOrigin";
import { getCollections } from "@/lib/db/collections";
import { verifyPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { setSessionCookie } from "@/lib/auth/cookie";
import { checkRateLimit } from "@/lib/auth/rateLimit";
import {
  readJsonBody,
  SMALL_JSON_LIMIT,
} from "@/lib/api/readJsonBody";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOGIN_LIMIT = 10;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

function authResponse(
  body: object,
  status = 200,
  extraHeaders: Record<string, string> = {}
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function POST(request: NextRequest) {
  const originError = requireSameOrigin(request);

  if (originError) {
    return originError;
  }

  try {
    const parsedBody = await readJsonBody(request, SMALL_JSON_LIMIT);

    if (!parsedBody.success) {
      return authResponse(
        { success: false, message: parsedBody.message },
        parsedBody.status
      );
    }

    if (
      !parsedBody.data ||
      typeof parsedBody.data !== "object" ||
      Array.isArray(parsedBody.data)
    ) {
      return authResponse(
        { success: false, message: "Invalid JSON request body." },
        400
      );
    }

    const body = parsedBody.data as Record<string, unknown>;

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string" ? body.password : "";

    if (
      !email ||
      !password ||
      !EMAIL_REGEX.test(email) ||
      email.length > 254 ||
      password.length > 72
    ) {
      return authResponse(
        { success: false, message: "Invalid email or password." },
        400
      );
    }

    const rateLimit = await checkRateLimit(
      `login:${email}`,
      LOGIN_LIMIT,
      LOGIN_WINDOW_MS
    );

    if (!rateLimit.allowed) {
      return authResponse(
        {
          success: false,
          message: "Too many login attempts. Please try again later.",
          retryAfterSeconds: rateLimit.retryAfterSeconds,
        },
        429,
        {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        }
      );
    }

    const { users } = await getCollections();
    const user = await users.findOne({ email });

    if (
      !user ||
      typeof user.passwordHash !== "string" ||
      !user.passwordHash ||
      !(await verifyPassword(password, user.passwordHash))
    ) {
      return authResponse(
        { success: false, message: "Invalid email or password." },
        401
      );
    }

    if (user.status !== "active") {
      return authResponse(
        { success: false, message: "This account is not active." },
        403
      );
    }

    const token = await createSession(user._id.toString());

    const response = authResponse({
      success: true,
      message: "Login successful.",
      user: {
        id: user._id.toString(),
        displayName: user.displayName,
        email: user.email,
        role: user.role,
      },
    });

    setSessionCookie(response, token);
    return response;
  } catch (error) {
    console.error("Login error:", error);

    return authResponse(
      { success: false, message: "Unable to log in." },
      500
    );
  }
}
