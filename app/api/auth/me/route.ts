import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/db/collections";
import { COOKIE_NAME, verifySession } from "@/lib/auth/session";
import { clearSessionCookie } from "@/lib/auth/cookie";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, user: null },
        { status: 401 }
      );
    }

    const userId = await verifySession(token);

    if (!userId || !ObjectId.isValid(userId)) {
      const response = NextResponse.json(
        { success: false, user: null },
        { status: 401 }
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
      const response = NextResponse.json(
        { success: false, user: null },
        { status: 401 }
      );
      clearSessionCookie(response);
      return response;
    }

    return NextResponse.json({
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
    return NextResponse.json(
      { success: false, user: null },
      { status: 500 }
    );
  }
}
