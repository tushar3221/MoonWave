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

    return NextResponse.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("Albums API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve albums." },
      { status: 500 }
    );
  }
}
