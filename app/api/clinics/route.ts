import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const clinics = await db.clinic.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json(clinics);
  } catch (error) {
    console.error("GET /api/clinics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch clinics" },
      { status: 500 }
    );
  }
}
