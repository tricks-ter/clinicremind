"use client";

import { formatTime } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Appointment, Patient, Clinic, Reminder } from "@prisma/client";

type AppointmentWithRelations = Appointment & {
  patient: Patient;
  clinic: Clinic;
  reminders?: Reminder[];
};

interface Props {
  appointment: AppointmentWithRelations;
  onView: (id: string) => void;
  onConfirm: (id: string) => void;
  onCancel: (id: string) => void;
}

export function AppointmentCard({ appointment, onView, onConfirm, onCancel }: Props) {
  const isConfirmed = appointment.status === "CONFIRMED";
  const isCancelled = appointment.status === "CANCELLED" || appointment.status === "NO_SHOW";
  const isCompleted = appointment.status === "COMPLETED";

  return (
    <div className="bg-card rounded-xl border border-border p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2 gap-2">
        <div>
          <span className="text-sm font-bold text-foreground">
            {formatTime(appointment.scheduledAt)}
          </span>
          <span className="text-muted-foreground mx-1.5 text-xs">·</span>
          <span className="text-sm font-medium text-foreground">
            {appointment.patient.firstName} {appointment.patient.lastName}
          </span>
        </div>
        <StatusBadge status={appointment.status} size="sm" />
      </div>

      <p className="text-xs text-muted-foreground mb-3">
        {appointment.doctorName ?? "Doctor TBD"}
        <span className="mx-1">·</span>
        <span className="text-foreground font-medium">{appointment.title}</span>
        <span className="mx-1">·</span>
        {appointment.durationMin}min
      </p>

      <div className="flex gap-2 pt-2 border-t border-border">
        <button
          onClick={() => onView(appointment.id)}
          className="flex-1 text-xs font-medium text-primary hover:bg-primary/10 rounded-lg py-1.5 transition-colors min-h-[40px] flex items-center justify-center gap-1"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Details
        </button>

        {!isConfirmed && !isCancelled && !isCompleted && (
          <button
            onClick={() => onConfirm(appointment.id)}
            className="flex-1 text-xs font-medium text-green-700 hover:bg-green-50 rounded-lg py-1.5 transition-colors min-h-[40px] flex items-center justify-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Confirm
          </button>
        )}

        {!isCancelled && !isCompleted && (
          <button
            onClick={() => onCancel(appointment.id)}
            className="flex-1 text-xs font-medium text-destructive hover:bg-destructive/10 rounded-lg py-1.5 transition-colors min-h-[40px] flex items-center justify-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
