import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import type { AppointmentStatus } from "@/app/generated/prisma/client";
import { timeStringToDate } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const dateRange = searchParams.get("dateRange") || "today";
    const doctorId = searchParams.get("doctorId");
    const status = searchParams.get("status") as AppointmentStatus | null;
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "25");

    const now = new Date();
    let start: Date;
    let end: Date;

    if (date) {
      start = new Date(date);
      start.setHours(0, 0, 0, 0);
      end = new Date(date);
      end.setHours(23, 59, 59, 999);
    } else if (startDate && endDate) {
      start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
    } else if (dateRange === "week") {
      start = new Date(now);
      start.setDate(now.getDate() - now.getDay());
      start.setHours(0, 0, 0, 0);
      end = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);
    } else if (dateRange === "month") {
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      end.setHours(23, 59, 59, 999);
    } else {
      start = new Date(now);
      start.setHours(0, 0, 0, 0);
      end = new Date(now);
      end.setHours(23, 59, 59, 999);
    }

    const where: Record<string, unknown> = {
      deletedAt: null,
      date: { gte: start, lte: end },
    };

    if (doctorId) where.doctorId = doctorId;
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { patient: { name: { contains: search } } },
        { patient: { phone: { contains: search } } },
      ];
    }

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        include: {
          patient: true,
          doctor: true,
          clinic: true,
          reminders: { orderBy: { createdAt: "desc" }, take: 5 },
        },
        orderBy: { date: "asc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.appointment.count({ where }),
    ]);

    return NextResponse.json({
      appointments,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("GET /api/appointments error:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      patientId,
      newPatient,
      doctorId,
      clinicId,
      date,
      time,
      duration,
      treatment,
      notes,
    } = body;

    let resolvedPatientId = patientId;

    if (!resolvedPatientId && newPatient) {
      const existing = await prisma.patient.findUnique({
        where: { phone: newPatient.phone },
      });
      if (existing) {
        resolvedPatientId = existing.id;
      } else {
        const patient = await prisma.patient.create({
          data: {
            name: newPatient.name,
            phone: newPatient.phone,
            email: newPatient.email,
          },
        });
        resolvedPatientId = patient.id;
      }
    }

    if (!resolvedPatientId) {
      return NextResponse.json(
        { error: "Patient is required" },
        { status: 400 }
      );
    }

    const appointmentDate = timeStringToDate(date, time);

    const appointment = await prisma.appointment.create({
      data: {
        patientId: resolvedPatientId,
        doctorId,
        clinicId,
        date: appointmentDate,
        duration: duration || 30,
        treatment,
        notes,
        status: "PENDING",
      },
      include: { patient: true, doctor: true, clinic: true },
    });

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    console.error("POST /api/appointments error:", error);
    return NextResponse.json(
      { error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}
