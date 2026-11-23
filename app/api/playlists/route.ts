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

    return NextResponse.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("Playlists API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve playlists." },
      { status: 500 }
    );
  }
}
