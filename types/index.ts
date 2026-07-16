import type {
  User,
  Clinic,
  Patient,
  Appointment,
  Reminder,
  ClinicMember,
  AppointmentStatus,
  ReminderStatus,
  ReminderType,
  Role,
} from "@prisma/client";

// ─── Re-exports from Prisma ───────────────────────────────────────────────────

export type {
  User,
  Clinic,
  Patient,
  Appointment,
  Reminder,
  ClinicMember,
  AppointmentStatus,
  ReminderStatus,
  ReminderType,
  Role,
};

// ─── Extended types with relations ───────────────────────────────────────────

export type AppointmentWithPatient = Appointment & {
  patient: Patient;
};

export type AppointmentWithReminders = Appointment & {
  patient: Patient;
  reminders: Reminder[];
};

export type PatientWithAppointments = Patient & {
  appointments: Appointment[];
};

export type ClinicWithMembers = Clinic & {
  members: Array<ClinicMember & { user: User }>;
};

// ─── Dashboard types ─────────────────────────────────────────────────────────

export interface DashboardStats {
  todayAppointments: number;
  pendingReminders: number;
  activePatients: number;
  noShowRate: number;
  remindersSentThisWeek: number;
  confirmationRate: number;
}

export interface ReminderDeliveryStats {
  scheduled: number;
  sent: number;
  delivered: number;
  read: number;
  failed: number;
  total: number;
}

// ─── API response types ───────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ─── Form types ───────────────────────────────────────────────────────────────

export interface CreateAppointmentInput {
  patientId: string;
  clinicId: string;
  title: string;
  description?: string;
  scheduledAt: Date;
  durationMin?: number;
  doctorName?: string;
  notes?: string;
}

export interface CreatePatientInput {
  clinicId: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  dateOfBirth?: Date;
  notes?: string;
}

export interface UpdateClinicInput {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  timezone?: string;
  language?: string;
  website?: string;
}

// ─── WhatsApp types ───────────────────────────────────────────────────────────

export interface WhatsAppMessage {
  to: string;
  body: string;
  appointmentId?: string;
  reminderId?: string;
}

export interface WhatsAppWebhookPayload {
  object: string;
  entry: Array<{
    id: string;
    changes: Array<{
      value: {
        messaging_product: string;
        metadata: {
          display_phone_number: string;
          phone_number_id: string;
        };
        statuses?: Array<{
          id: string;
          status: "sent" | "delivered" | "read" | "failed";
          timestamp: string;
          recipient_id: string;
        }>;
        messages?: Array<{
          from: string;
          id: string;
          timestamp: string;
          type: string;
          text?: { body: string };
        }>;
      };
      field: string;
    }>;
  }>;
}

// ─── Misc ─────────────────────────────────────────────────────────────────────

export type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: number;
};

export type ColorScheme = "light" | "dark" | "system";
