
import { randomUUID } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { getCollections } from "@/lib/db/collections";

const COOKIE_NAME = "moonwave_session";
const SESSION_DURATION = "7d";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must contain at least 32 characters.");
  }

  return new TextEncoder().encode(secret);
}

export { COOKIE_NAME };

export async function createSession(userId: string): Promise<string> {
  const sessionId = randomUUID();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DURATION_MS);

  const { sessions } = await getCollections();

  await sessions.insertOne({
    _id: sessionId,
    userId,
    expiresAt,
    createdAt: now,
  });

  try {
    const token = await new SignJWT({ sid: sessionId })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(userId)
      .setIssuedAt()
      .setExpirationTime(SESSION_DURATION)
      .sign(getSecret());

    return token;
  } catch (error) {
    await sessions.deleteOne({ _id: sessionId });
    throw error;
  }
}

export async function verifySession(
  token: string
): Promise<string | null> {
  let userId: string;
  let sessionId: string;

  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.sid !== "string"
    ) {
      return null;
    }

    userId = payload.sub;
    sessionId = payload.sid;
  } catch {
    return null;
  }

  const { sessions } = await getCollections();

  const session = await sessions.findOne({
    _id: sessionId,
    userId,
    expiresAt: { $gt: new Date() },
  });

  return session ? userId : null;
}

export async function revokeSession(
  token: string
): Promise<boolean> {
  let sessionId: string;
  let userId: string;

  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.sid !== "string" ||
      typeof payload.sub !== "string"
    ) {
      return false;
    }

    sessionId = payload.sid;
    userId = payload.sub;
  } catch {
    return false;
  }

  const { sessions } = await getCollections();

  const result = await sessions.deleteOne({
    _id: sessionId,
    userId,
  });

  return result.deletedCount === 1;
}
