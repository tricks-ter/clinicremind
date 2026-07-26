import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db, getClinicForUser } from "@/lib/db";
import { timeStringToDate } from "@/lib/utils";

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
    const dateRange = searchParams.get("dateRange") ?? "today";
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const doctorName = searchParams.get("doctorName");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = parseInt(searchParams.get("limit") ?? "25");

    const now = new Date();
    let start: Date;
    let end: Date;

    if (startDate && endDate) {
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
      clinicId: clinic.id,
      deletedAt: null,
      scheduledAt: { gte: start, lte: end },
    };

    if (doctorName) where.doctorName = { contains: doctorName, mode: "insensitive" };
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { patient: { firstName: { contains: search, mode: "insensitive" } } },
        { patient: { lastName: { contains: search, mode: "insensitive" } } },
        { patient: { phone: { contains: search } } },
        { title: { contains: search, mode: "insensitive" } },
      ];
    }

    const [appointments, total] = await Promise.all([
      db.appointment.findMany({
        where,
        include: {
          patient: true,
          clinic: true,
          reminders: { orderBy: { createdAt: "desc" }, take: 10 },
        },
        orderBy: { scheduledAt: "asc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.appointment.count({ where }),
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
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    const body = await request.json();
    const {
      patientId,
      newPatient,
      doctorName,
      date,
      time,
      durationMin = 30,
      title,
      notes,
      description,
    } = body;

    let resolvedPatientId: string | undefined = patientId;

    if (!resolvedPatientId && newPatient) {
      const existing = await db.patient.findFirst({
        where: { clinicId: clinic.id, phone: newPatient.phone },
      });
      resolvedPatientId = existing
        ? existing.id
        : (
            await db.patient.create({
              data: {
                clinicId: clinic.id,
                firstName: newPatient.firstName,
                lastName: newPatient.lastName,
                phone: newPatient.phone,
                email: newPatient.email,
              },
            })
          ).id;
    }

    if (!resolvedPatientId) {
      return NextResponse.json(
        { error: "Patient is required" },
        { status: 400 }
      );
    }

    const appointment = await db.appointment.create({
      data: {
        clinicId: clinic.id,
        patientId: resolvedPatientId,
        doctorName,
        scheduledAt: timeStringToDate(date, time),
        durationMin,
        title,
        notes,
        description,
        status: "PENDING",
      },
      include: { patient: true, clinic: true },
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
