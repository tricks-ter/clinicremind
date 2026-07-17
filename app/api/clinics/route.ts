import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const clinics = await prisma.clinic.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json(clinics);
  } catch (error) {
    console.error("GET /api/clinics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch clinics" },
      { status: 500 }
    );
  }
}
