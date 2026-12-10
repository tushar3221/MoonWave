
import { NextRequest, NextResponse } from "next/server";
import { requireSameOrigin } from "@/lib/api/requireSameOrigin";
import { COOKIE_NAME, revokeSession } from "@/lib/auth/session";
import { clearSessionCookie } from "@/lib/auth/cookie";

export const runtime = "nodejs";

function logoutResponse(body: object, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  const originError = requireSameOrigin(request);

  if (originError) {
    return originError;
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;

  try {
    if (token) {
      await revokeSession(token);
    }

    const response = logoutResponse({
      success: true,
      message: "Logged out successfully.",
    });

    clearSessionCookie(response);
    return response;
  } catch (error) {
    console.error("Logout session revocation error:", error);

    return logoutResponse(
      {
        success: false,
        message: "Unable to securely end the session. Please try again.",
      },
      503
    );
  }
}
