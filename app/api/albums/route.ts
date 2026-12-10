import { NextResponse } from "next/server";
import { getCollections } from "@/lib/db/collections";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { albums } = await getCollections();

    const results = await albums
      .find({})
      .sort({ year: -1, title: 1 })
      .toArray();

    const data = results.map((album) => ({
      id: album.id,
      title: album.title,
      artist: album.artist,
      cover: album.cover,
      year: album.year,
      genre: album.genre,
      description: album.description,
      duration: album.duration,
      songs: album.songs,
      theme: album.theme,
    }));

    return NextResponse.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("Albums API error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to retrieve albums." },
      { status: 500 }
    );
  }
}
