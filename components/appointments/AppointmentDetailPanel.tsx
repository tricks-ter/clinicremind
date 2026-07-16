"use client";

import { useState, useEffect } from "react";
import { formatDate, formatTime, formatDateTime, formatPhoneNumber, formatWhatsAppLink, cn } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface Reminder {
  id: string;
  type: string;
  sentAt: Date | string | null;
  delivered: boolean;
  response: string | null;
  respondedAt: Date | string | null;
  createdAt: Date | string;
}

interface AppointmentDetail {
  id: string;
  date: Date | string;
  duration: number;
  treatment: string;
  status: string;
  notes?: string | null;
  createdAt: Date | string;
  patient: { id: string; name: string; phone: string; email?: string | null };
  doctor: { id: string; name: string; specialty?: string | null };
  clinic: { id: string; name: string };
  reminders: Reminder[];
}

interface AppointmentDetailPanelProps {
  appointmentId: string | null;
  onClose: () => void;
  onStatusChange: () => void;
}

const STATUS_ACTIONS = [
  { status: "CONFIRMED", label: "Confirm", icon: "✓", color: "bg-green-600 hover:bg-green-700 text-white" },
  { status: "CANCELLED", label: "Cancel", icon: "✗", color: "bg-red-500 hover:bg-red-600 text-white" },
  { status: "COMPLETED", label: "Complete", icon: "✅", color: "bg-blue-600 hover:bg-blue-700 text-white" },
  { status: "NO_SHOW", label: "No-Show", icon: "⚠", color: "bg-orange-500 hover:bg-orange-600 text-white" },
];

const REMINDER_TYPE_LABELS: Record<string, string> = {
  DAY_BEFORE: "Day Before",
  HOUR_BEFORE: "Hour Before",
  CONFIRMATION: "Confirmation",
};

export function AppointmentDetailPanel({
  appointmentId,
  onClose,
  onStatusChange,
}: AppointmentDetailPanelProps) {
  const [appointment, setAppointment] = useState<AppointmentDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!appointmentId) return;
    setLoading(true);
    fetch(`/api/appointments/${appointmentId}`)
      .then((r) => r.json())
      .then(setAppointment)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [appointmentId]);

  async function changeStatus(status: string) {
    if (!appointment) return;
    setUpdatingStatus(status);
    try {
      const res = await fetch(`/api/appointments/${appointment.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const updated = await res.json();
        setAppointment((prev) => prev ? { ...prev, status: updated.status } : prev);
        onStatusChange();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingStatus(null);
    }
  }

  const isOpen = !!appointmentId;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white sticky top-0">
          <div className="flex items-center gap-3">
            {appointment && (
              <>
                <div>
                  <h2 className="text-base font-bold text-gray-900">
                    {appointment.patient.name}
                  </h2>
                  <StatusBadge status={appointment.status} size="sm" />
                </div>
              </>
            )}
            {loading && (
              <div className="h-8 w-32 bg-gray-100 rounded-lg animate-pulse" />
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {loading && (
            <div className="p-6 space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-100 rounded-xl animate-pulse" />
              ))}
            </div>
          )}

          {!loading && appointment && (
            <>
              {/* Info Grid */}
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <InfoRow icon="👤" label="Patient" value={appointment.patient.name} />
                <InfoRow
                  icon="📱"
                  label="Phone"
                  value={
                    <a
                      href={formatWhatsAppLink(appointment.patient.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline flex items-center gap-1"
                    >
                      {formatPhoneNumber(appointment.patient.phone)}
                      <span className="text-xs">↗</span>
                    </a>
                  }
                />
                <InfoRow icon="👨‍⚕️" label="Doctor" value={appointment.doctor.name} />
                <InfoRow icon="🏥" label="Clinic" value={appointment.clinic.name} />
                <InfoRow icon="📅" label="Date" value={formatDate(appointment.date)} />
                <InfoRow icon="⏰" label="Time" value={formatTime(appointment.date)} />
                <InfoRow icon="⏱️" label="Duration" value={`${appointment.duration} min`} />
                <InfoRow icon="🦷" label="Treatment" value={appointment.treatment} />
                {appointment.patient.email && (
                  <InfoRow
                    icon="📧"
                    label="Email"
                    value={
                      <a
                        href={`mailto:${appointment.patient.email}`}
                        className="text-blue-600 hover:underline"
                      >
                        {appointment.patient.email}
                      </a>
                    }
                    fullWidth
                  />
                )}
                {appointment.notes && (
                  <InfoRow
                    icon="📋"
                    label="Notes"
                    value={appointment.notes}
                    fullWidth
                  />
                )}
                <InfoRow icon="📊" label="Status" value={<StatusBadge status={appointment.status} />} />
                <InfoRow
                  icon="🕐"
                  label="Created"
                  value={formatDateTime(appointment.createdAt)}
                />
              </div>

              {/* Reminder History */}
              {appointment.reminders.length > 0 && (
                <div className="px-6 pb-6">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span>📨</span> Reminder History
                  </h3>
                  <div className="rounded-xl border border-gray-200 overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-100 text-xs">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-2 text-left font-medium text-gray-500">Sent At</th>
                          <th className="px-3 py-2 text-left font-medium text-gray-500">Type</th>
                          <th className="px-3 py-2 text-left font-medium text-gray-500">Delivered</th>
                          <th className="px-3 py-2 text-left font-medium text-gray-500">Response</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-50">
                        {appointment.reminders.map((r) => (
                          <tr key={r.id}>
                            <td className="px-3 py-2 text-gray-600">
                              {r.sentAt ? formatDateTime(r.sentAt) : "—"}
                            </td>
                            <td className="px-3 py-2 text-gray-600">
                              {REMINDER_TYPE_LABELS[r.type] ?? r.type}
                            </td>
                            <td className="px-3 py-2">
                              {r.delivered ? (
                                <span className="text-green-600">✅ Yes</span>
                              ) : (
                                <span className="text-gray-400">—</span>
                              )}
                            </td>
                            <td className="px-3 py-2 text-gray-600">
                              {r.response ?? "—"}
                              {r.respondedAt && (
                                <span className="text-gray-400 ml-1">
                                  at {formatTime(r.respondedAt)}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Action Buttons */}
        {!loading && appointment && (
          <div className="px-6 py-4 border-t border-gray-100 bg-white">
            <p className="text-xs text-gray-500 mb-3 font-medium">Update Status</p>
            <div className="grid grid-cols-2 gap-2">
              {STATUS_ACTIONS.filter((a) => a.status !== appointment.status).map((action) => (
                <button
                  key={action.status}
                  onClick={() => changeStatus(action.status)}
                  disabled={!!updatingStatus}
                  className={cn(
                    "flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] disabled:opacity-60",
                    action.color
                  )}
                >
                  {updatingStatus === action.status ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <span>{action.icon}</span>
                  )}
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function InfoRow({
  icon,
  label,
  value,
  fullWidth,
}: {
  icon: string;
  label: string;
  value: React.ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-0.5", fullWidth && "col-span-2")}>
      <p className="text-xs text-gray-400 flex items-center gap-1">
        <span>{icon}</span>
        {label}
      </p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  );
}
