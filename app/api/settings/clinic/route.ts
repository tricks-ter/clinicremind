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

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    return NextResponse.json(clinic);
  } catch (error) {
    console.error("GET /api/settings/clinic error:", error);
    return NextResponse.json(
      { error: "Failed to fetch clinic" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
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
    const { name, phone, address, timezone, website, logoUrl } = body;

    const updated = await prisma.clinic.update({
      where: { id: clinic.id },
      data: {
        name: name ?? clinic.name,
        phone: phone ?? clinic.phone,
        address: address ?? clinic.address,
        timezone: timezone ?? clinic.timezone,
        website: website ?? clinic.website,
        logoUrl: logoUrl ?? clinic.logoUrl,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/settings/clinic error:", error);
    return NextResponse.json(
      { error: "Failed to update clinic" },
      { status: 500 }
    );
  }
}
