
import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/db/collections";
import { COOKIE_NAME, verifySession } from "@/lib/auth/session";
import { clearSessionCookie } from "@/lib/auth/cookie";

export const runtime = "nodejs";

function authResponse(
  body: object,
  status = 200
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(COOKIE_NAME)?.value;

    if (!token) {
      return authResponse(
        { success: false, user: null },
        401
      );
    }

    const userId = await verifySession(token);

    if (!userId || !ObjectId.isValid(userId)) {
      const response = authResponse(
        { success: false, user: null },
        401
      );
      clearSessionCookie(response);
      return response;
    }

    const { users } = await getCollections();

    const user = await users.findOne({
      _id: new ObjectId(userId),
      status: "active",
    });

    if (!user) {
      const response = authResponse(
        { success: false, user: null },
        401
      );
      clearSessionCookie(response);
      return response;
    }

    return authResponse({
      success: true,
      user: {
        id: user._id.toString(),
        displayName: user.displayName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Session check error:", error);

    return authResponse(
      { success: false, user: null },
      500
    );
  }
}
