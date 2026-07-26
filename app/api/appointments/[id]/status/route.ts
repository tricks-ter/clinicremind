import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { AppointmentStatus } from "@/types";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { status } = (await request.json()) as { status: AppointmentStatus };

    const validStatuses: AppointmentStatus[] = [
      "PENDING",
      "SCHEDULED",
      "CONFIRMED",
      "CANCELLED",
      "COMPLETED",
      "NO_SHOW",
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const appointment = await db.appointment.update({
      where: { id },
      data: { status },
      include: { patient: true },
    });

    return NextResponse.json(appointment);
  } catch (error) {
    console.error("PATCH /api/appointments/[id]/status error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
