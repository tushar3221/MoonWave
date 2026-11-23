import { NextRequest, NextResponse } from "next/server";
import { getCollections } from "@/lib/db/collections";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { setSessionCookie } from "@/lib/auth/cookie";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const displayName =
      typeof body.displayName === "string" ? body.displayName.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password =
      typeof body.password === "string" ? body.password : "";

    if (!displayName || displayName.length > 60) {
      return NextResponse.json(
        { success: false, message: "Enter a valid display name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return NextResponse.json(
        { success: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (password.length < 8 || password.length > 72) {
      return NextResponse.json(
        { success: false, message: "Password must be 8–72 characters." },
        { status: 400 }
      );
    }

    const { users } = await getCollections();

    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "An account with this email already exists." },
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

    const token = await createSession(result.insertedId.toString());

    const response = NextResponse.json(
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
      return NextResponse.json(
        { success: false, message: "An account with this email already exists." },
        { status: 409 }
      );
    }

    console.error("Registration error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to create your account." },
      { status: 500 }
    );
  }
}
