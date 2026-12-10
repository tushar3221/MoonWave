
import { NextResponse } from "next/server";
import { getCollections } from "@/lib/db/collections";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { playlists } = await getCollections();

    const results = await playlists
      .find({ source: "system" })
      .sort({ title: 1 })
      .toArray();

    const data = results.map((playlist) => ({
      id: playlist.id,
      title: playlist.title,
      description: playlist.description,
      cover: playlist.cover,
      creator: playlist.creator,
      followers: playlist.followers,
      songs: playlist.songs,
      public: playlist.public,
      theme: playlist.theme,
    }));

    return NextResponse.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("Playlists API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve playlists." },
      { status: 500 }
    );
  }
}
