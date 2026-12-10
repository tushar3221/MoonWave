import { NextRequest, NextResponse } from "next/server";
import { getCollections } from "@/lib/db/collections";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const songId = request.nextUrl.searchParams.get("songId")?.trim();

    if (!songId) {
      return NextResponse.json(
        { success: false, message: "A songId is required." },
        { status: 400 }
      );
    }

    const { songs, lyrics } = await getCollections();

    const song = await songs.findOne({ id: songId });

    if (!song) {
      return NextResponse.json(
        { success: false, message: "Song not found." },
        { status: 404 }
      );
    }

    const result = await lyrics.findOne({
      songId,
      audioUrl: song.audio,
      language: "en",
      status: "published",
      $or: [
        { audioExperienceId: null },
        { audioExperienceId: { $exists: false } },
      ],
    });

    if (!result) {
      return NextResponse.json({
        success: true,
        available: false,
        songId,
        message: "Published lyrics are not available for this audio version.",
        data: null,
      });
    }

    return NextResponse.json({
      success: true,
      available: true,
      data: {
        id: result.id,
        songId: result.songId,
        audioExperienceId: result.audioExperienceId ?? null,
        audioUrl: result.audioUrl,
        language: result.language,
        status: result.status,
        syncType: result.syncType,
        source: result.source,
        lines: result.lines,
        createdAt: result.createdAt.toISOString(),
        updatedAt: result.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("Lyrics API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve lyrics." },
      { status: 500 }
    );
  }
}
