import { NextResponse } from "next/server";
import { getCollections } from "@/lib/db/collections";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { songs } = await getCollections();

    const results = await songs
      .find({})
      .sort({ title: 1 })
      .toArray();

    const data = results.map((song) => ({
      id: song.id,
      title: song.title,
      artist: song.artist,
      album: song.album,
      image: song.image,
      audio: song.audio,
      duration: song.duration,
      durationLabel: song.durationLabel,
      year: song.year,
      genre: song.genre,
      streams: song.streams,
      plays: song.plays,
      explicit: song.explicit,
      featured: song.featured,
      lyrics: song.lyrics,
      theme: song.theme,
    }));

    return NextResponse.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("Songs API error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to retrieve songs." },
      { status: 500 }
    );
  }
}
