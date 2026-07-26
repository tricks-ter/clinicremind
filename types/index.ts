import type {
  User,
  Clinic,
  Patient,
  Appointment,
  Reminder,
  ClinicMember,
} from "@prisma/client";

// ─── Re-exports from Prisma ───────────────────────────────────────────────────

export type {
  User,
  Clinic,
  Patient,
  Appointment,
  Reminder,
  ClinicMember,
};

// ─── Status string unions ─────────────────────────────────────────────────────

export type AppointmentStatus =
  | "PENDING"
  | "SCHEDULED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export type ReminderStatus =
  | "SCHEDULED"
  | "SENT"
  | "DELIVERED"
  | "READ"
  | "FAILED";

export type ReminderType =
  | "HOURS_48"
  | "HOURS_24"
  | "HOURS_2"
  | "FOLLOW_UP"
  | "CUSTOM";

export type Role = "OWNER" | "ADMIN" | "STAFF";

// ─── Extended types with relations ───────────────────────────────────────────

export type AppointmentWithPatient = Appointment & {
  patient: Patient;
};

export type AppointmentWithRelations = Appointment & {
  patient: Patient;
  reminders: Reminder[];
  clinic: Clinic;
};

export type PatientWithAppointments = Patient & {
  appointments: Appointment[];
};

export type ClinicWithMembers = Clinic & {
  members: Array<ClinicMember & { user: User }>;
};

// ─── Dashboard types ─────────────────────────────────────────────────────────

export interface DashboardStats {
  todayTotal: number;
  confirmed: number;
  pending: number;
  cancelled: number;
  noShow: number;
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
  patientId?: string;
  clinicId: string;
  newPatient?: {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
  };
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

// ─── Misc ─────────────────────────────────────────────────────────────────────

export type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: number;
};

export type ColorScheme = "light" | "dark" | "system";

// ─── Time slots ───────────────────────────────────────────────────────────────

export type DateRangeOption = "today" | "week" | "month" | "custom";
