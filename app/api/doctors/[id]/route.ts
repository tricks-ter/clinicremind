import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db, getClinicForUser } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const doctor = await db.doctor.findUnique({ where: { id } });
    if (!doctor) {
      return NextResponse.json({ error: "Doctor not found" }, { status: 404 });
    }

    return NextResponse.json(doctor);
  } catch (error) {
    console.error("GET /api/doctors/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch doctor" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    const { id } = await params;
    const body = await request.json();
    const { name, specialization, phone, email, colorCode, isActive } = body;

    const doctor = await db.doctor.update({
      where: { id, clinicId: clinic.id },
      data: {
        name: name?.trim(),
        specialization: specialization?.trim() || null,
        phone: phone?.trim() || null,
        email: email?.trim() || null,
        colorCode: colorCode ?? "#0D9488",
        isActive: isActive ?? true,
      },
    });

    return NextResponse.json(doctor);
  } catch (error) {
    console.error("PUT /api/doctors/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update doctor" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    const { id } = await params;
    const doctor = await db.doctor.update({
      where: { id, clinicId: clinic.id },
      data: { isActive: false },
    });

    return NextResponse.json(doctor);
  } catch (error) {
    console.error("DELETE /api/doctors/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to deactivate doctor" },
      { status: 500 }
    );
  }
}
