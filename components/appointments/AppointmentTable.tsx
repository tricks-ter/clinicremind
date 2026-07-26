"use client";

import { formatTime } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AppointmentCard } from "./AppointmentCard";
import type { Appointment, Patient, Clinic, Reminder } from "@prisma/client";
import { Eye, Check, X } from "lucide-react";

type AppointmentRow = Appointment & {
  patient: Patient;
  clinic: Clinic;
  reminders?: Reminder[];
};

interface Props {
  appointments: AppointmentRow[];
  onView: (id: string) => void;
  onConfirm: (id: string) => void;
  onCancel: (id: string) => void;
  loading?: boolean;
}

export function AppointmentTable({ appointments, onView, onConfirm, onCancel, loading }: Props) {
  if (loading) {
    return (
      <div className="space-y-2.5">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-muted rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <div className="text-5xl mb-3">📅</div>
        <p className="font-medium">No appointments found</p>
        <p className="text-sm mt-1">Try adjusting the filters or create a new appointment</p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto rounded-xl border border-border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted/50">
            <tr>
              {["⏰ Time", "👤 Patient", "👨‍⚕️ Doctor", "🦷 Treatment", "⏱ Duration", "📊 Status", "🔘 Actions"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border/60">
            {appointments.map((appt) => {
              const isCancelled = appt.status === "CANCELLED" || appt.status === "NO_SHOW";
              const isConfirmed = appt.status === "CONFIRMED";
              const isCompleted = appt.status === "COMPLETED";

              return (
                <tr
                  key={appt.id}
                  className="hover:bg-muted/30 cursor-pointer transition-colors"
                  onClick={() => onView(appt.id)}
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="text-sm font-semibold">{formatTime(appt.scheduledAt)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium">{appt.patient.firstName} {appt.patient.lastName}</p>
                    <p className="text-xs text-muted-foreground">{appt.patient.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">
                    {appt.doctorName ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-sm">{appt.title}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
                    {appt.durationMin} min
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={appt.status} />
                  </td>
                  <td
                    className="px-4 py-3 whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onView(appt.id)}
                        title="View"
                        className="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {!isConfirmed && !isCancelled && !isCompleted && (
                        <button
                          onClick={() => onConfirm(appt.id)}
                          title="Confirm"
                          className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      {!isCancelled && !isCompleted && (
                        <button
                          onClick={() => onCancel(appt.id)}
                          title="Cancel"
                          className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden space-y-3">
        {appointments.map((appt) => (
          <AppointmentCard
            key={appt.id}
            appointment={appt}
            onView={onView}
            onConfirm={onConfirm}
            onCancel={onCancel}
          />
        ))}
      </div>
    </>
  );
}
