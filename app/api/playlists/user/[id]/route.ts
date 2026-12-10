
import { ObjectId } from "mongodb";
import { NextRequest } from "next/server";
import { requireSameOrigin } from "@/lib/api/requireSameOrigin";
import { noStoreJson } from "@/lib/api/noStoreJson";
import { getCollections } from "@/lib/db/collections";
import { requireActiveUser } from "@/lib/auth/requireActiveUser";
import {
  readJsonBody,
  PLAYLIST_JSON_LIMIT,
} from "@/lib/api/readJsonBody";

export const runtime = "nodejs";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

    const { id } = await context.params;
    const playlistId = typeof id === "string" ? id.trim() : "";

    if (!playlistId) {
      return noStoreJson(
        { success: false, message: "Invalid playlist id." },
        { status: 400 }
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

    if (
      !parsedBody.data ||
      typeof parsedBody.data !== "object" ||
      Array.isArray(parsedBody.data)
    ) {
      return noStoreJson(
        { success: false, message: "Invalid playlist data." },
        { status: 400 }
      );
    }

    const body = parsedBody.data as Record<string, unknown>;
    const updates: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (body.title !== undefined) {
      if (
        typeof body.title !== "string" ||
        !body.title.trim() ||
        body.title.trim().length > 80
      ) {
        return noStoreJson(
          { success: false, message: "Invalid playlist title." },
          { status: 400 }
        );
      }

      updates.title = body.title.trim();
    }

    if (body.description !== undefined) {
      if (
        typeof body.description !== "string" ||
        body.description.trim().length > 500
      ) {
        return noStoreJson(
          { success: false, message: "Invalid playlist description." },
          { status: 400 }
        );
      }

      updates.description = body.description.trim();
    }

    if (body.cover !== undefined) {
      if (
        typeof body.cover !== "string" ||
        body.cover.trim().length > 500 ||
        !(
          (body.cover.trim().startsWith("/") &&
            !body.cover.trim().startsWith("//")) ||
          /^https:\/\//i.test(body.cover.trim())
        )
      ) {
        return noStoreJson(
          { success: false, message: "Invalid playlist cover." },
          { status: 400 }
        );
      }

      updates.cover = body.cover.trim();
    }

    if (body.songs !== undefined) {
      if (
        !Array.isArray(body.songs) ||
        body.songs.length > 500 ||
        !body.songs.every(
          (id) =>
            typeof id === "string" &&
            id.trim().length > 0 &&
            id.trim().length <= 120
        )
      ) {
        return noStoreJson(
          { success: false, message: "Invalid playlist songs." },
          { status: 400 }
        );
      }

      const songIds = [
        ...new Set(body.songs.map((id: string) => id.trim())),
      ];

      const { songs } = await getCollections();

      if (
        songIds.length > 0 &&
        (await songs.countDocuments({
          id: { $in: songIds },
        })) !== songIds.length
      ) {
        return noStoreJson(
          {
            success: false,
            message: "One or more songs were not found.",
          },
          { status: 400 }
        );
      }

      updates.songs = songIds;
    }

    if (body.public !== undefined) {
      if (typeof body.public !== "boolean") {
        return noStoreJson(
          { success: false, message: "Invalid visibility setting." },
          { status: 400 }
        );
      }

      updates.public = body.public;
    }

    if (Object.keys(updates).length === 1) {
      return noStoreJson(
        { success: false, message: "No valid updates provided." },
        { status: 400 }
      );
    }

    const { playlists } = await getCollections();

    const filter = ObjectId.isValid(playlistId)
      ? {
          $or: [
            { id: playlistId },
            { _id: new ObjectId(playlistId) },
          ],
          ownerId: userId,
          source: "user" as const,
        }
      : {
          id: playlistId,
          ownerId: userId,
          source: "user" as const,
        };

    const result = await playlists.findOneAndUpdate(
      filter,
      { $set: updates },
      { returnDocument: "after" }
    );

    if (!result) {
      return noStoreJson(
        { success: false, message: "Playlist not found." },
        { status: 404 }
      );
    }

    const {
      _id,
      ownerId: omittedOwnerId,
      ...publicPlaylist
    } = result;

    void omittedOwnerId;

    return noStoreJson({
      success: true,
      data: {
        ...publicPlaylist,
        id: publicPlaylist.id || String(_id),
      },
    });
  } catch (error) {
    console.error("PATCH /api/playlists/user/[id] error:", error);

    return noStoreJson(
      { success: false, message: "Unable to update playlist." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

    const { id } = await context.params;
    const playlistId = typeof id === "string" ? id.trim() : "";

    if (!playlistId) {
      return noStoreJson(
        { success: false, message: "Invalid playlist id." },
        { status: 400 }
      );
    }

    const { playlists } = await getCollections();

    const filter = ObjectId.isValid(playlistId)
      ? {
          $or: [
            { id: playlistId },
            { _id: new ObjectId(playlistId) },
          ],
          ownerId: userId,
          source: "user" as const,
        }
      : {
          id: playlistId,
          ownerId: userId,
          source: "user" as const,
        };

    const deleted = await playlists.findOneAndDelete(filter);

    if (!deleted) {
      return noStoreJson(
        { success: false, message: "Playlist not found." },
        { status: 404 }
      );
    }

    return noStoreJson({
      success: true,
      message: "Playlist deleted.",
    });
  } catch (error) {
    console.error("DELETE /api/playlists/user/[id] error:", error);

    return noStoreJson(
      { success: false, message: "Unable to delete playlist." },
      { status: 500 }
    );
  }
}
