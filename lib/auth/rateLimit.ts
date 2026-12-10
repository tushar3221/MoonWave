
import { createHash } from "node:crypto";
import { getCollections } from "@/lib/db/collections";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export async function checkRateLimit(
  identifier: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  if (
    !identifier.trim() ||
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    !Number.isSafeInteger(windowMs) ||
    windowMs < 1000
  ) {
    throw new Error("Invalid rate-limit configuration.");
  }

  const now = new Date();
  const nextExpiry = new Date(now.getTime() + windowMs);

  const key = createHash("sha256")
    .update(identifier.trim().toLowerCase())
    .digest("hex");

  const { rateLimits } = await getCollections();

  let record;

  try {
    record = await rateLimits.findOneAndUpdate(
      { _id: key },
      [
        {
          $set: {
            count: {
              $cond: [
                {
                  $lte: [
                    { $ifNull: ["$expiresAt", new Date(0)] },
                    now,
                  ],
                },
                1,
                { $add: [{ $ifNull: ["$count", 0] }, 1] },
              ],
            },
            createdAt: {
              $cond: [
                {
                  $lte: [
                    { $ifNull: ["$expiresAt", new Date(0)] },
                    now,
                  ],
                },
                now,
                "$createdAt",
              ],
            },
            expiresAt: {
              $cond: [
                {
                  $lte: [
                    { $ifNull: ["$expiresAt", new Date(0)] },
                    now,
                  ],
                },
                nextExpiry,
                "$expiresAt",
              ],
            },
          },
        },
      ],
      {
        upsert: true,
        returnDocument: "after",
        includeResultMetadata: false,
      }
    );
  } catch (error) {
    // Concurrent first-time upserts can race on the unique _id.
    // Retry the atomic update without upsert if another request
    // created the record first.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      record = await rateLimits.findOneAndUpdate(
        { _id: key },
        [
          {
            $set: {
              count: {
                $cond: [
                  { $lte: ["$expiresAt", now] },
                  1,
                  { $add: ["$count", 1] },
                ],
              },
              createdAt: {
                $cond: [
                  { $lte: ["$expiresAt", now] },
                  now,
                  "$createdAt",
                ],
              },
              expiresAt: {
                $cond: [
                  { $lte: ["$expiresAt", now] },
                  nextExpiry,
                  "$expiresAt",
                ],
              },
            },
          },
        ],
        {
          returnDocument: "after",
          includeResultMetadata: false,
        }
      );
    } else {
      throw error;
    }
  }

  if (!record) {
    throw new Error("Unable to retrieve rate-limit record.");
  }

  return {
    allowed: record.count <= limit,
    remaining: Math.max(0, limit - record.count),
    retryAfterSeconds: Math.max(
      0,
      Math.ceil((record.expiresAt.getTime() - Date.now()) / 1000)
    ),
  };
}
