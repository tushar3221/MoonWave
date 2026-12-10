
import { NextRequest } from "next/server";
import { noStoreJson } from "@/lib/api/noStoreJson";
import { requireSameOrigin } from "@/lib/api/requireSameOrigin";
import { getCollections } from "@/lib/db/collections";
import { requireActiveUser } from "@/lib/auth/requireActiveUser";
import {
  readJsonBody,
  SMALL_JSON_LIMIT,
} from "@/lib/api/readJsonBody";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const userId = await requireActiveUser(request);

    if (!userId) {
      return noStoreJson(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { listeningHistory } = await getCollections();

    const records = await listeningHistory
      .find({ userId })
      .sort({ playedAt: -1 })
      .limit(50)
      .toArray();

    return noStoreJson({
      success: true,
      data: records.map((item) => ({
        songId: item.songId,
        playedAt: item.playedAt,
        listenedSeconds: item.listenedSeconds,
        completed: item.completed,
      })),
    });
  } catch (error) {
    console.error("GET /api/history error:", error);

    return noStoreJson(
      { success: false, message: "Unable to load listening history." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const originError = requireSameOrigin(request);

  if (originError) {
    return originError;
  }
  try {
    const userId = await requireActiveUser(request);

    if (!userId) {
      return noStoreJson(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const parsedBody = await readJsonBody(request, SMALL_JSON_LIMIT);

    if (!parsedBody.success) {
      return noStoreJson(
        { success: false, message: parsedBody.message },
        { status: parsedBody.status }
      );
    }

    if (
      !parsedBody.data ||
      typeof parsedBody.data !== "object" ||
      Array.isArray(parsedBody.data)
    ) {
      return noStoreJson(
        { success: false, message: "Invalid request body." },
        { status: 400 }
      );
    }

    const data = parsedBody.data as Record<string, unknown>;

    const songId =
      typeof data.songId === "string" ? data.songId.trim() : "";

    const listenedSeconds =
      data.listenedSeconds === undefined ? 0 : data.listenedSeconds;

    const completed =
      data.completed === undefined ? false : data.completed;

    if (
      !songId ||
      songId.length > 120 ||
      typeof listenedSeconds !== "number" ||
      !Number.isSafeInteger(listenedSeconds) ||
      listenedSeconds < 0 ||
      listenedSeconds > 86400 ||
      typeof completed !== "boolean"
    ) {
      return noStoreJson(
        { success: false, message: "Invalid history entry." },
        { status: 400 }
      );
    }

    const { listeningHistory, songs } = await getCollections();

    const songExists = await songs.findOne(
      { id: songId },
      { projection: { _id: 1 } }
    );

    if (!songExists) {
      return noStoreJson(
        { success: false, message: "Song not found." },
        { status: 404 }
      );
    }

    const playedAt = new Date();

    await listeningHistory.insertOne({
      userId,
      songId,
      playedAt,
      listenedSeconds,
      completed,
    });

    return noStoreJson(
      {
        success: true,
        entry: { songId, playedAt, listenedSeconds, completed },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/history error:", error);

    return noStoreJson(
      { success: false, message: "Unable to record listening history." },
      { status: 500 }
    );
  }
}
