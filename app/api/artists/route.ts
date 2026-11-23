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

    return NextResponse.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("Artists API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve artists." },
      { status: 500 }
    );
  }
}
