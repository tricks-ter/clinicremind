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
    const template = await db.messageTemplate.findUnique({ where: { id } });
    if (!template) {
      return NextResponse.json(
        { error: "Template not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(template);
  } catch (error) {
    console.error("GET /api/settings/templates/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch template" },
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
    const {
      messageBody,
      language,
      hasConfirmButton,
      hasCancelButton,
      hasRescheduleButton,
      hasCallButton,
      isActive,
    } = body;

    const template = await db.messageTemplate.update({
      where: { id, clinicId: clinic.id },
      data: {
        messageBody,
        language,
        hasConfirmButton,
        hasCancelButton,
        hasRescheduleButton,
        hasCallButton,
        isActive,
      },
    });

    return NextResponse.json(template);
  } catch (error) {
    console.error("PUT /api/settings/templates/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update template" },
      { status: 500 }
    );
  }
}
