"use client";

import { formatTime, formatWhatsAppLink } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface AppointmentWithRelations {
  id: string;
  date: Date | string;
  duration: number;
  treatment: string;
  status: string;
  notes?: string | null;
  patient: { id: string; name: string; phone: string; email?: string | null };
  doctor: { id: string; name: string; specialty?: string | null };
  clinic: { id: string; name: string };
}

interface AppointmentCardProps {
  appointment: AppointmentWithRelations;
  onView: (id: string) => void;
  onConfirm: (id: string) => void;
  onCancel: (id: string) => void;
}

export function AppointmentCard({
  appointment,
  onView,
  onConfirm,
  onCancel,
}: AppointmentCardProps) {
  const time = formatTime(appointment.date);
  const isConfirmed = appointment.status === "CONFIRMED";
  const isCancelled =
    appointment.status === "CANCELLED" || appointment.status === "NO_SHOW";

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-gray-900">{time}</span>
          <span className="text-gray-300">•</span>
          <span className="text-sm font-medium text-gray-800 truncate max-w-[120px]">
            {appointment.patient.name}
          </span>
        </div>
        <StatusBadge status={appointment.status} size="sm" />
      </div>

      <div className="text-xs text-gray-500 mb-3 space-y-0.5">
        <p>
          {appointment.doctor.name} •{" "}
          <span className="text-gray-700 font-medium">
            {appointment.treatment}
          </span>
        </p>
        <p>{appointment.duration} min</p>
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
        <button
          onClick={() => onView(appointment.id)}
          className="flex-1 text-xs font-medium text-blue-600 hover:text-blue-800 py-1.5 px-3 rounded-lg hover:bg-blue-50 transition-colors text-center min-h-[36px] flex items-center justify-center gap-1"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Details
        </button>

        {!isConfirmed && !isCancelled && (
          <button
            onClick={() => onConfirm(appointment.id)}
            className="flex-1 text-xs font-medium text-green-600 hover:text-green-800 py-1.5 px-3 rounded-lg hover:bg-green-50 transition-colors text-center min-h-[36px] flex items-center justify-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Confirm
          </button>
        )}

        {!isCancelled && (
          <button
            onClick={() => onCancel(appointment.id)}
            className="flex-1 text-xs font-medium text-red-500 hover:text-red-700 py-1.5 px-3 rounded-lg hover:bg-red-50 transition-colors text-center min-h-[36px] flex items-center justify-center gap-1"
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
