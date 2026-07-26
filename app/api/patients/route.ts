import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db, getClinicForUser } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";

    if (!q.trim()) {
      return NextResponse.json([]);
    }

    const patients = await db.patient.findMany({
      where: {
        clinicId: clinic.id,
        deletedAt: null,
        OR: [
          { firstName: { contains: q, mode: "insensitive" } },
          { lastName: { contains: q, mode: "insensitive" } },
          { phone: { contains: q } },
        ],
      },
      take: 10,
      orderBy: { firstName: "asc" },
    });

    return NextResponse.json(patients);
  } catch (error) {
    console.error("GET /api/patients error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    const body = await request.json();
    const { firstName, lastName, phone, email, notes } = body;

    if (!firstName || !lastName || !phone) {
      return NextResponse.json(
        { error: "firstName, lastName, and phone are required" },
        { status: 400 }
      );
    }

    const existing = await db.patient.findFirst({
      where: { clinicId: clinic.id, phone },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Patient with this phone already exists", patient: existing },
        { status: 409 }
      );
    }

    const patient = await db.patient.create({
      data: { clinicId: clinic.id, firstName, lastName, phone, email, notes },
    });

    return NextResponse.json(patient, { status: 201 });
  } catch (error) {
    console.error("POST /api/patients error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
