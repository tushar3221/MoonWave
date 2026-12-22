import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { COOKIE_NAME, verifySession } from "@/lib/auth/session";
import { getCollections } from "@/lib/db/collections";
export async function requireAdmin() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;
  const id = await verifySession(token);
  if (!id || !ObjectId.isValid(id)) return null;
  const { users } = await getCollections();
  return users.findOne({ _id: new ObjectId(id), status: "active", role: "admin" }, { projection: { _id: 1, displayName: 1 } });
}
