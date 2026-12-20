
import { NextResponse } from "next/server";
import getMongoClient from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const client = await getMongoClient();

    await client.db().command({ ping: 1 });

    return NextResponse.json(
      {
        success: true,
        application: "MoonWave",
        database: "connected",
        message: "MoonWave backend is operational.",
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("MoonWave health check failed:", error);

    return NextResponse.json(
      {
        success: false,
        application: "MoonWave",
        database: "disconnected",
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
