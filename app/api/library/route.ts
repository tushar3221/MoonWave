
import { NextRequest } from "next/server";
import { noStoreJson } from "@/lib/api/noStoreJson";
import { requireSameOrigin } from "@/lib/api/requireSameOrigin";
import { type UpdateFilter } from "mongodb";
import { getCollections } from "@/lib/db/collections";
import type { UserLibraryDocument } from "@/lib/db/types";
import { requireActiveUser } from "@/lib/auth/requireActiveUser";
import {
  readJsonBody,
  SMALL_JSON_LIMIT,
} from "@/lib/api/readJsonBody";

export const runtime = "nodejs";

type LibraryAction =
  | "addFavorite"
  | "removeFavorite"
  | "addDownload"
  | "removeDownload"
  | "addExperience"
  | "removeExperience";

const VALID_ACTIONS = new Set<LibraryAction>([
  "addFavorite",
  "removeFavorite",
  "addDownload",
  "removeDownload",
  "addExperience",
  "removeExperience",
]);

export async function GET(request: NextRequest) {
  try {
    const userId = await requireActiveUser(request);

    if (!userId) {
      return noStoreJson(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { userLibraries } = await getCollections();
    const doc = await userLibraries.findOne({ userId });

    return noStoreJson({
      success: true,
      favoriteSongIds: doc?.favoriteSongIds ?? [],
      favoriteExperienceIds: doc?.favoriteExperienceIds ?? [],
      downloadedSongIds: doc?.downloadedSongIds ?? [],
    });
  } catch (error) {
    console.error("GET /api/library error:", error);

    return noStoreJson(
      { success: false, message: "Unable to load library." },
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
        { success: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const body = parsedBody.data as Record<string, unknown>;

    const songId =
      typeof body.songId === "string" ? body.songId.trim() : "";

    const rawAction =
      typeof body.action === "string" ? body.action : "";

    if (!songId || !VALID_ACTIONS.has(rawAction as LibraryAction)) {
      return noStoreJson(
        { success: false, message: "Invalid songId or action." },
        { status: 400 }
      );
    }

    const action = rawAction as LibraryAction;
    const { userLibraries } = await getCollections();
    const now = new Date();

    const experienceIds = new Set([
      "original",
      "spatial-8d",
      "instrumental",
      "live",
      "remix",
      "vocal",
      "atmospheric",
      "moonwave-signature",
    ]);

    const experienceAction =
      action === "addExperience" ||
      action === "removeExperience";

    if (experienceAction && !experienceIds.has(songId)) {
      return noStoreJson(
        { success: false, message: "Invalid experience ID." },
        { status: 400 }
      );
    }

    const field = experienceAction
      ? "favoriteExperienceIds"
      : action === "addFavorite" || action === "removeFavorite"
        ? "favoriteSongIds"
        : "downloadedSongIds";

    const adding =
      action === "addFavorite" ||
      action === "addDownload" ||
      action === "addExperience";

    const updateFilter: UpdateFilter<UserLibraryDocument> = {
      $set: { updatedAt: now },
      $setOnInsert: {
        userId,
        createdAt: now,
        ...(field !== "favoriteSongIds"
          ? { favoriteSongIds: [] } : {}),
        ...(field !== "downloadedSongIds"
          ? { downloadedSongIds: [] } : {}),
        ...(field !== "favoriteExperienceIds"
          ? { favoriteExperienceIds: [] } : {}),
      },
    };

    if (adding) {
      updateFilter.$addToSet = { [field]: songId };
    } else {
      updateFilter.$pull = {
        [field]: songId,
      } as unknown as UpdateFilter<UserLibraryDocument>["$pull"];
    }

    const result = await userLibraries.findOneAndUpdate(
      { userId },
      updateFilter,
      { upsert: true, returnDocument: "after" }
    );

    return noStoreJson({
      success: true,
      favoriteSongIds: result?.favoriteSongIds ?? [],
      favoriteExperienceIds: result?.favoriteExperienceIds ?? [],
      downloadedSongIds: result?.downloadedSongIds ?? [],
    });
  } catch (error) {
    console.error("POST /api/library error:", error);

    return noStoreJson(
      { success: false, message: "Unable to update library." },
      { status: 500 }
    );
  }
}
