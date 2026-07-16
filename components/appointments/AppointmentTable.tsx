"use client";

import { formatTime } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AppointmentCard } from "@/components/appointments/AppointmentCard";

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

interface AppointmentTableProps {
  appointments: AppointmentWithRelations[];
  onView: (id: string) => void;
  onConfirm: (id: string) => void;
  onCancel: (id: string) => void;
  loading?: boolean;
}

export function AppointmentTable({
  appointments,
  onView,
  onConfirm,
  onCancel,
  loading,
}: AppointmentTableProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-3">📅</div>
        <p className="font-medium text-gray-500">No appointments found</p>
        <p className="text-sm mt-1">Try adjusting filters or create a new appointment</p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                ⏰ Time
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                👤 Patient
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                👨‍⚕️ Doctor
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                🦷 Treatment
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                ⏱️ Duration
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                📊 Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                🔘 Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {appointments.map((appt) => {
              const isCancelled =
                appt.status === "CANCELLED" || appt.status === "NO_SHOW";
              const isConfirmed = appt.status === "CONFIRMED";
              const isCompleted = appt.status === "COMPLETED";
              return (
                <tr
                  key={appt.id}
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onView(appt.id)}
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="text-sm font-semibold text-gray-900">
                      {formatTime(appt.date)}
                    </span>
                    <span className="text-xs text-gray-400 ml-1.5">
                      {appt.duration}m
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-gray-900">
                      {appt.patient.name}
                    </p>
                    <p className="text-xs text-gray-400">{appt.patient.phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-700">{appt.doctor.name}</p>
                    {appt.doctor.specialty && (
                      <p className="text-xs text-gray-400">
                        {appt.doctor.specialty}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-700">{appt.treatment}</p>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                    {appt.duration} min
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={appt.status} />
                  </td>
                  <td
                    className="px-4 py-3 whitespace-nowrap text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onView(appt.id)}
                        title="View details"
                        className="p-1.5 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      {!isConfirmed && !isCancelled && !isCompleted && (
                        <button
                          onClick={() => onConfirm(appt.id)}
                          title="Confirm"
                          className="p-1.5 text-green-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                      )}
                      {!isCancelled && !isCompleted && (
                        <button
                          onClick={() => onCancel(appt.id)}
                          title="Cancel"
                          className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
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

      {/* Mobile Cards */}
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
