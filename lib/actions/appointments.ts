"use server";

import { auth } from "@/lib/auth";
import { db, getClinicForUser } from "@/lib/db";
import { revalidatePath } from "next/cache";
import type { AppointmentStatus } from "@/types";
import { timeStringToDate } from "@/lib/utils";

const DEMO_CLINIC_ID = "clinic-demo";

/** Resolve clinic ID: use authenticated user's clinic, or fall back to demo. */
async function resolveClinicId(overrideId?: string): Promise<string> {
  if (overrideId) return overrideId;
  const session = await auth();
  if (session?.user?.id) {
    const clinic = await getClinicForUser(session.user.id);
    if (clinic) return clinic.id;
  }
  return DEMO_CLINIC_ID;
}

export interface AppointmentFilters {
  clinicId?: string;
  dateRange?: "today" | "week" | "month" | "custom";
  startDate?: string;
  endDate?: string;
  doctorName?: string;
  status?: AppointmentStatus;
  search?: string;
  page?: number;
  limit?: number;
}

export async function getAppointments(filters: AppointmentFilters = {}) {
  const {
    dateRange = "today",
    startDate,
    endDate,
    doctorName,
    status,
    search,
    page = 1,
    limit = 25,
  } = filters;

  const clinicId = await resolveClinicId(filters.clinicId);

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
    clinicId,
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

  return { appointments, total, page, limit, pages: Math.ceil(total / limit) };
}

export async function getTodayStats(overrideClinicId?: string) {
  const clinicId = await resolveClinicId(overrideClinicId);

  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  const base = { clinicId, deletedAt: null, scheduledAt: { gte: start, lte: end } };

  const [total, confirmed, pending, cancelled, noShow] = await Promise.all([
    db.appointment.count({ where: base }),
    db.appointment.count({ where: { ...base, status: "CONFIRMED" } }),
    db.appointment.count({ where: { ...base, status: "PENDING" } }),
    db.appointment.count({ where: { ...base, status: "CANCELLED" } }),
    db.appointment.count({ where: { ...base, status: "NO_SHOW" } }),
  ]);

  return { todayTotal: total, confirmed, pending, cancelled: cancelled + noShow };
}

export async function getAppointmentById(id: string) {
  return db.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      clinic: true,
      reminders: { orderBy: { scheduledAt: "asc" } },
    },
  });
}

export interface CreateAppointmentData {
  clinicId?: string;
  patientId?: string;
  newPatient?: {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
  };
  doctorName: string;
  date: string;
  time: string;
  durationMin: number;
  title: string;
  notes?: string;
  description?: string;
}

export async function createAppointment(data: CreateAppointmentData) {
  const clinicId = await resolveClinicId(data.clinicId);
  let patientId = data.patientId;

  if (!patientId && data.newPatient) {
    const existing = await db.patient.findFirst({
      where: { clinicId, phone: data.newPatient.phone },
    });
    patientId = existing
      ? existing.id
      : (
          await db.patient.create({
            data: {
              clinicId,
              firstName: data.newPatient.firstName,
              lastName: data.newPatient.lastName,
              phone: data.newPatient.phone,
              email: data.newPatient.email,
            },
          })
        ).id;
  }

  if (!patientId) throw new Error("Patient is required");

  const appointment = await db.appointment.create({
    data: {
      clinicId,
      patientId,
      doctorName: data.doctorName,
      scheduledAt: timeStringToDate(data.date, data.time),
      durationMin: data.durationMin,
      title: data.title,
      notes: data.notes,
      description: data.description,
      status: "PENDING",
    },
    include: { patient: true, clinic: true },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/appointments");
  return appointment;
}

export async function changeAppointmentStatus(
  id: string,
  status: AppointmentStatus
) {
  const appointment = await db.appointment.update({
    where: { id },
    data: { status },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/appointments");
  return appointment;
}

export async function updateAppointment(
  id: string,
  data: Partial<CreateAppointmentData>
) {
  const updateData: Record<string, unknown> = {};
  if (data.doctorName !== undefined) updateData.doctorName = data.doctorName;
  if (data.durationMin !== undefined) updateData.durationMin = data.durationMin;
  if (data.title !== undefined) updateData.title = data.title;
  if (data.notes !== undefined) updateData.notes = data.notes;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.date && data.time)
    updateData.scheduledAt = timeStringToDate(data.date, data.time);

  const appointment = await db.appointment.update({
    where: { id },
    data: updateData,
    include: { patient: true, clinic: true },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/appointments");
  return appointment;
}

export async function searchPatients(query: string, overrideClinicId?: string) {
  const clinicId = await resolveClinicId(overrideClinicId);
  return db.patient.findMany({
    where: {
      clinicId,
      deletedAt: null,
      OR: [
        { firstName: { contains: query, mode: "insensitive" } },
        { lastName: { contains: query, mode: "insensitive" } },
        { phone: { contains: query } },
      ],
    },
    take: 10,
    orderBy: { firstName: "asc" },
  });
}

export async function getDoctors(overrideClinicId?: string) {
  const clinicId = await resolveClinicId(overrideClinicId);
  const rows = await db.appointment.findMany({
    where: { clinicId, doctorName: { not: null } },
    select: { doctorName: true },
    distinct: ["doctorName"],
    orderBy: { doctorName: "asc" },
  });
  return rows.map((r) => r.doctorName).filter(Boolean) as string[];
}
