export type AppointmentStatus = "confirmed" | "pending" | "cancelled" | "completed";

export type ReminderStatus = "scheduled" | "sent" | "delivered" | "failed";

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email?: string;
  dateOfBirth?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Appointment {
  id: string;
  patientId: string;
  patient?: Patient;
  doctorName: string;
  type: string;
  scheduledAt: Date;
  durationMinutes: number;
  status: AppointmentStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Reminder {
  id: string;
  appointmentId: string;
  appointment?: Appointment;
  scheduledAt: Date;
  sentAt?: Date;
  status: ReminderStatus;
  messageBody: string;
  whatsappMessageId?: string;
  createdAt: Date;
}

export interface DashboardStats {
  appointmentsToday: number;
  activePatients: number;
  remindersSentThisWeek: number;
  showUpRatePercent: number;
}
