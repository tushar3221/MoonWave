import { NextResponse } from "next/server";
import { getCollections } from "@/lib/db/collections";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { artists } = await getCollections();

    const results = await artists
      .find({})
      .sort({ name: 1 })
      .toArray();

    const data = results.map((artist) => ({
      id: artist.id,
      name: artist.name,
      image: artist.image,
      cover: artist.cover,
      verified: artist.verified,
      biography: artist.biography,
      genres: artist.genres,
      followers: artist.followers,
      monthlyListeners: artist.monthlyListeners,
      albums: artist.albums,
      songs: artist.songs,
      socials: artist.socials,
      theme: artist.theme,
    }));

    return NextResponse.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("Artists API error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to retrieve artists." },
      { status: 500 }
    );
  }
}
