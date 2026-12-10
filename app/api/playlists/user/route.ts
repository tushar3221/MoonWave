
import { NextRequest } from "next/server";
import { noStoreJson } from "@/lib/api/noStoreJson";
import { requireSameOrigin } from "@/lib/api/requireSameOrigin";
import type { Collection } from "mongodb";

import { getCollections } from "@/lib/db/collections";
import { requireActiveUser } from "@/lib/auth/requireActiveUser";
import type { PlaylistDocument, SongDocument } from "@/lib/db/types";

import {
  readJsonBody,
  PLAYLIST_JSON_LIMIT,
} from "@/lib/api/readJsonBody";

export const runtime = "nodejs";

function slugifyPlaylistId(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  const suffix = Math.random().toString(36).slice(2, 7);

  return `${base || "playlist"}-${suffix}`;
}

export async function GET(request: NextRequest) {
  try {
    const userId = await requireActiveUser(request);

    if (!userId) {
      return noStoreJson(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { playlists } = await getCollections();

    const docs = await playlists
      .find({ ownerId: userId, source: "user" })
      .sort({ updatedAt: -1 })
      .toArray();

    return noStoreJson({
      success: true,
      count: docs.length,
      data: docs.map(
        ({ _id, ownerId: omittedOwnerId, createdAt, updatedAt, ...playlist }) => {
          void omittedOwnerId;

          return {
            ...playlist,
            id: playlist.id || String(_id),
            createdAt,
            updatedAt,
          };
        }
      ),
    });
  } catch (error) {
    console.error("GET /api/playlists/user error:", error);

    return noStoreJson(
      { success: false, message: "Unable to load user playlists." },
      { status: 500 }
    );
  }
}

function validatePlaylistBody(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  const data = body as Record<string, unknown>;

  const title =
    typeof data.title === "string" ? data.title.trim() : "";

  const description =
    data.description === undefined
      ? "Personal MoonWave playlist."
      : typeof data.description === "string"
        ? data.description.trim()
        : null;

  const cover =
    data.cover === undefined
      ? "/playlists/daily-mix.jpg"
      : typeof data.cover === "string"
        ? data.cover.trim()
        : null;

  const songs = data.songs === undefined ? [] : data.songs;
  const isPublic = data.public === undefined ? false : data.public;

  if (
    !title ||
    title.length > 80 ||
    description === null ||
    description.length > 500 ||
    cover === null ||
    cover.length > 500 ||
    !(
      (cover.startsWith("/") && !cover.startsWith("//")) ||
      /^https:\/\//i.test(cover)
    ) ||
    !Array.isArray(songs) ||
    songs.length > 500 ||
    !songs.every(
      (id) =>
        typeof id === "string" &&
        id.trim().length > 0 &&
        id.trim().length <= 120
    ) ||
    typeof isPublic !== "boolean"
  ) {
    return null;
  }

  return {
    title,
    description,
    cover,
    songs: [...new Set(songs.map((id: string) => id.trim()))],
    isPublic,
  };
}

async function allSongsExist(
  songIds: string[],
  collection: Collection<SongDocument>
): Promise<boolean> {
  if (songIds.length === 0) {
    return true;
  }

  return (
    (await collection.countDocuments({
      id: { $in: songIds },
    })) === songIds.length
  );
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

    const parsedBody = await readJsonBody(
      request,
      PLAYLIST_JSON_LIMIT
    );

    if (!parsedBody.success) {
      return noStoreJson(
        { success: false, message: parsedBody.message },
        { status: parsedBody.status }
      );
    }

    const validated = validatePlaylistBody(parsedBody.data);

    if (!validated) {
      return noStoreJson(
        { success: false, message: "Invalid playlist data." },
        { status: 400 }
      );
    }

    const {
      title,
      description,
      cover,
      songs: songIds,
      isPublic,
    } = validated;

    const { playlists, users, songs } = await getCollections();

    if (!(await allSongsExist(songIds, songs))) {
      return noStoreJson(
        {
          success: false,
          message: "One or more songs were not found.",
        },
        { status: 400 }
      );
    }

    const owner = await users.findOne({ _id: userId });
    const now = new Date();
    const id = slugifyPlaylistId(title);

    const doc: PlaylistDocument = {
      id,
      title,
      description,
      cover,
      creator: owner?.displayName || "MoonWave Listener",
      followers: "1",
      songs: songIds,
      public: isPublic,
      theme: {
        primary: "#7c3aed",
        secondary: "#2563eb",
        accent: "#ffffff",
      },
      ownerId: userId,
      source: "user",
      createdAt: now,
      updatedAt: now,
    };

    await playlists.insertOne(doc);

    const {
      _id: insertedId,
      ownerId: omittedOwnerId,
      ...publicPlaylist
    } = doc;

    void insertedId;
    void omittedOwnerId;

    return noStoreJson(
      {
        success: true,
        data: publicPlaylist,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/playlists/user error:", error);

    return noStoreJson(
      { success: false, message: "Unable to create playlist." },
      { status: 500 }
    );
  }
}
