import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const DEMO_CLINIC_ID = "clinic-demo";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";
    const clinicId = searchParams.get("clinicId") ?? DEMO_CLINIC_ID;

    if (!q.trim()) {
      return NextResponse.json([]);
    }

    const patients = await db.patient.findMany({
      where: {
        clinicId,
        OR: [
          { firstName: { contains: q } },
          { lastName: { contains: q } },
          { phone: { contains: q } },
        ],
      },
      take: 10,
      orderBy: { firstName: "asc" },
    });

    return NextResponse.json(patients);
  } catch (error) {
    console.error("GET /api/patients:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const clinicId = searchParams.get("clinicId") ?? DEMO_CLINIC_ID;
    const body = await request.json();
    const { firstName, lastName, phone, email, notes } = body;

    if (!firstName || !lastName || !phone) {
      return NextResponse.json({ error: "firstName, lastName, and phone are required" }, { status: 400 });
    }

    const existing = await db.patient.findFirst({ where: { clinicId, phone } });
    if (existing) {
      return NextResponse.json(
        { error: "Patient with this phone already exists", patient: existing },
        { status: 409 }
      );
    }

    const patient = await db.patient.create({
      data: { clinicId, firstName, lastName, phone, email, notes },
    });

    return NextResponse.json(patient, { status: 201 });
  } catch (error) {
    console.error("POST /api/patients:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
