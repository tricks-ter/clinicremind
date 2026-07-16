import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { timeStringToDate } from "@/lib/utils";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: true,
        doctor: true,
        clinic: true,
        reminders: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!appointment) {
      return NextResponse.json(
        { error: "Appointment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(appointment);
  } catch (error) {
    console.error("GET /api/appointments/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointment" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { doctorId, date, time, duration, treatment, notes } = body;

    const updateData: Record<string, unknown> = {};
    if (doctorId) updateData.doctorId = doctorId;
    if (duration) updateData.duration = duration;
    if (treatment) updateData.treatment = treatment;
    if (notes !== undefined) updateData.notes = notes;
    if (date && time) updateData.date = timeStringToDate(date, time);

    const appointment = await prisma.appointment.update({
      where: { id },
      data: updateData,
      include: { patient: true, doctor: true, clinic: true },
    });

    return NextResponse.json(appointment);
  } catch (error) {
    console.error("PUT /api/appointments/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update appointment" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.appointment.update({
      where: { id },
      data: { deletedAt: new Date(), status: "CANCELLED" },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/appointments/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete appointment" },
      { status: 500 }
    );
  }
}
