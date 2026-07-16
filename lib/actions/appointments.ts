"use server";

import { prisma } from "@/lib/db/prisma";
import { revalidatePath } from "next/cache";
import type { AppointmentStatus } from "@/app/generated/prisma/client";
import { timeStringToDate } from "@/lib/utils";

export interface AppointmentFilters {
  date?: string;
  dateRange?: "today" | "week" | "month" | "custom";
  startDate?: string;
  endDate?: string;
  doctorId?: string;
  status?: AppointmentStatus;
  search?: string;
  page?: number;
  limit?: number;
}

export async function getAppointments(filters: AppointmentFilters = {}) {
  const {
    date,
    dateRange = "today",
    startDate,
    endDate,
    doctorId,
    status,
    search,
    page = 1,
    limit = 25,
  } = filters;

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
        reminders: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
      },
      orderBy: { date: "asc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.appointment.count({ where }),
  ]);

  return { appointments, total, page, limit, pages: Math.ceil(total / limit) };
}

export async function getTodayStats() {
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  const [total, confirmed, pending, cancelled, noShow] = await Promise.all([
    prisma.appointment.count({
      where: { deletedAt: null, date: { gte: start, lte: end } },
    }),
    prisma.appointment.count({
      where: {
        deletedAt: null,
        date: { gte: start, lte: end },
        status: "CONFIRMED",
      },
    }),
    prisma.appointment.count({
      where: {
        deletedAt: null,
        date: { gte: start, lte: end },
        status: "PENDING",
      },
    }),
    prisma.appointment.count({
      where: {
        deletedAt: null,
        date: { gte: start, lte: end },
        status: "CANCELLED",
      },
    }),
    prisma.appointment.count({
      where: {
        deletedAt: null,
        date: { gte: start, lte: end },
        status: "NO_SHOW",
      },
    }),
  ]);

  return { total, confirmed, pending, cancelled: cancelled + noShow };
}

export async function getAppointmentById(id: string) {
  return prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
      clinic: true,
      reminders: {
        orderBy: { createdAt: "asc" },
      },
    },
  });
}

export interface CreateAppointmentData {
  patientId?: string;
  newPatient?: {
    name: string;
    phone: string;
    email?: string;
  };
  doctorId: string;
  clinicId: string;
  date: string;
  time: string;
  duration: number;
  treatment: string;
  notes?: string;
}

export async function createAppointment(data: CreateAppointmentData) {
  let patientId = data.patientId;

  if (!patientId && data.newPatient) {
    const existing = await prisma.patient.findUnique({
      where: { phone: data.newPatient.phone },
    });
    if (existing) {
      patientId = existing.id;
    } else {
      const patient = await prisma.patient.create({
        data: {
          name: data.newPatient.name,
          phone: data.newPatient.phone,
          email: data.newPatient.email,
        },
      });
      patientId = patient.id;
    }
  }

  if (!patientId) throw new Error("Patient is required");

  const appointmentDate = timeStringToDate(data.date, data.time);

  const appointment = await prisma.appointment.create({
    data: {
      patientId,
      doctorId: data.doctorId,
      clinicId: data.clinicId,
      date: appointmentDate,
      duration: data.duration,
      treatment: data.treatment,
      notes: data.notes,
      status: "PENDING",
    },
    include: { patient: true, doctor: true, clinic: true },
  });

  revalidatePath("/");
  revalidatePath("/appointments");
  return appointment;
}

export async function updateAppointment(
  id: string,
  data: Partial<CreateAppointmentData>
) {
  const updateData: Record<string, unknown> = {};

  if (data.doctorId) updateData.doctorId = data.doctorId;
  if (data.duration) updateData.duration = data.duration;
  if (data.treatment) updateData.treatment = data.treatment;
  if (data.notes !== undefined) updateData.notes = data.notes;
  if (data.date && data.time) {
    updateData.date = timeStringToDate(data.date, data.time);
  }

  const appointment = await prisma.appointment.update({
    where: { id },
    data: updateData,
    include: { patient: true, doctor: true, clinic: true },
  });

  revalidatePath("/");
  revalidatePath("/appointments");
  revalidatePath(`/appointments/${id}`);
  return appointment;
}

export async function changeAppointmentStatus(
  id: string,
  status: AppointmentStatus
) {
  const appointment = await prisma.appointment.update({
    where: { id },
    data: { status },
  });

  revalidatePath("/");
  revalidatePath("/appointments");
  return appointment;
}

export async function softDeleteAppointment(id: string) {
  await prisma.appointment.update({
    where: { id },
    data: { deletedAt: new Date(), status: "CANCELLED" },
  });

  revalidatePath("/");
  revalidatePath("/appointments");
}

export async function getDoctors(clinicId?: string) {
  return prisma.doctor.findMany({
    where: clinicId ? { clinicId } : undefined,
    include: { clinic: true },
    orderBy: { name: "asc" },
  });
}

export async function getClinics() {
  return prisma.clinic.findMany({ orderBy: { name: "asc" } });
}

export async function searchPatients(query: string) {
  return prisma.patient.findMany({
    where: {
      OR: [
        { name: { contains: query } },
        { phone: { contains: query } },
      ],
    },
    take: 10,
    orderBy: { name: "asc" },
  });
}
