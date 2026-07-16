import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

async function getClinicForUser(userId: string) {
  const member = await prisma.clinicMember.findFirst({
    where: { userId },
    include: { clinic: true },
  });
  return member?.clinic ?? null;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const doctor = await prisma.doctor.findUnique({
      where: { id: params.id },
    });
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
  { params }: { params: { id: string } }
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

    const body = await request.json();
    const { name, specialization, phone, email, colorCode, isActive } = body;

    const doctor = await prisma.doctor.update({
      where: { id: params.id, clinicId: clinic.id },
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
  { params }: { params: { id: string } }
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

    // Soft delete by deactivating
    const doctor = await prisma.doctor.update({
      where: { id: params.id, clinicId: clinic.id },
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
