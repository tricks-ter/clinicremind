import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db, getClinicForUser } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const clinicId =
      searchParams.get("clinicId") ??
      (await getClinicForUser(session.user.id))?.id;

    const doctors = await db.doctor.findMany({
      where: clinicId ? { clinicId } : undefined,
      orderBy: { name: "asc" },
    });

    return NextResponse.json(doctors);
  } catch (error) {
    console.error("GET /api/doctors error:", error);
    return NextResponse.json(
      { error: "Failed to fetch doctors" },
      { status: 500 }
    );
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
    const { name, specialization, phone, email, colorCode } = body;

    if (!name?.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const doctor = await db.doctor.create({
      data: {
        clinicId: clinic.id,
        name: name.trim(),
        specialization: specialization?.trim() || null,
        phone: phone?.trim() || null,
        email: email?.trim() || null,
        colorCode: colorCode ?? "#0D9488",
        isActive: true,
      },
    });

    return NextResponse.json(doctor, { status: 201 });
  } catch (error) {
    console.error("POST /api/doctors error:", error);
    return NextResponse.json(
      { error: "Failed to create doctor" },
      { status: 500 }
    );
  }
}
