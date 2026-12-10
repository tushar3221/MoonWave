import { ObjectId } from "mongodb";
import type { NextRequest } from "next/server";

import { getCollections } from "@/lib/db/collections";
import { COOKIE_NAME, verifySession } from "@/lib/auth/session";

export async function requireActiveUser(
  request: NextRequest
): Promise<ObjectId | null> {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) return null;

  const userId = await verifySession(token);

  if (!userId || !ObjectId.isValid(userId)) {
    return null;
  }

  const { users } = await getCollections();

  const user = await users.findOne(
    {
      _id: new ObjectId(userId),
      status: "active",
    },
    {
      projection: { _id: 1 },
    }
  );

  return user ? new ObjectId(userId) : null;
}
