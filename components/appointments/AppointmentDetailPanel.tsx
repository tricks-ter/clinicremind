"use client";

import { useState, useEffect } from "react";
import { formatDateShort, formatTime, formatDateTime, formatPhoneNumber, formatWhatsAppLink, cn } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Appointment, Patient, Clinic, Reminder } from "@prisma/client";
import type { AppointmentStatus } from "@/types";

type FullAppointment = Appointment & {
  patient: Patient;
  clinic: Clinic;
  reminders: Reminder[];
};

const REMINDER_TYPE_LABELS: Record<string, string> = {
  HOURS_48: "48h Before",
  HOURS_24: "24h Before",
  HOURS_2: "2h Before",
  FOLLOW_UP: "Follow-Up",
  CUSTOM: "Custom",
};

const STATUS_ACTIONS: { status: AppointmentStatus; label: string; icon: string; classes: string }[] = [
  { status: "CONFIRMED", label: "Confirm", icon: "✓", classes: "bg-green-600 hover:bg-green-700 text-white" },
  { status: "CANCELLED", label: "Cancel", icon: "✗", classes: "bg-destructive hover:bg-destructive/90 text-white" },
  { status: "COMPLETED", label: "Complete", icon: "✅", classes: "bg-blue-600 hover:bg-blue-700 text-white" },
  { status: "NO_SHOW", label: "No-Show", icon: "⚠", classes: "bg-orange-500 hover:bg-orange-600 text-white" },
];

interface Props {
  appointmentId: string | null;
  onClose: () => void;
  onStatusChange: () => void;
}

export function AppointmentDetailPanel({ appointmentId, onClose, onStatusChange }: Props) {
  const [appt, setAppt] = useState<FullAppointment | null>(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    if (!appointmentId) { setAppt(null); return; }
    setLoading(true);
    fetch(`/api/appointments/${appointmentId}`)
      .then(r => r.json())
      .then(setAppt)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [appointmentId]);

  async function changeStatus(status: AppointmentStatus) {
    if (!appt) return;
    setUpdating(status);
    try {
      const res = await fetch(`/api/appointments/${appt.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const updated = await res.json();
        setAppt(prev => prev ? { ...prev, status: updated.status } : prev);
        onStatusChange();
      }
    } finally {
      setUpdating(null);
    }
  }

  const isOpen = !!appointmentId;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      )}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full sm:w-[500px] bg-background border-l border-border shadow-2xl flex flex-col transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-background z-10">
          {appt ? (
            <div>
              <h2 className="text-base font-bold text-foreground">
                {appt.patient.firstName} {appt.patient.lastName}
              </h2>
              <StatusBadge status={appt.status} size="sm" />
            </div>
          ) : loading ? (
            <div className="h-8 w-36 bg-muted rounded animate-pulse" />
          ) : (
            <h2 className="text-base font-bold">Appointment Details</h2>
          )}
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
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
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-10 bg-muted rounded-xl animate-pulse" />
              ))}
            </div>
          )}

          {!loading && appt && (
            <>
              {/* Info grid */}
              <div className="p-6 grid grid-cols-2 gap-x-6 gap-y-4">
                <InfoRow icon="👤" label="Patient" value={`${appt.patient.firstName} ${appt.patient.lastName}`} />
                <InfoRow
                  icon="📱"
                  label="Phone"
                  value={
                    <a href={formatWhatsAppLink(appt.patient.phone)} target="_blank" rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1">
                      {formatPhoneNumber(appt.patient.phone)}
                      <span className="text-xs">↗</span>
                    </a>
                  }
                />
                <InfoRow icon="👨‍⚕️" label="Doctor" value={appt.doctorName ?? "—"} />
                <InfoRow icon="🏥" label="Clinic" value={appt.clinic.name} />
                <InfoRow icon="📅" label="Date" value={formatDateShort(appt.scheduledAt)} />
                <InfoRow icon="⏰" label="Time" value={formatTime(appt.scheduledAt)} />
                <InfoRow icon="⏱️" label="Duration" value={`${appt.durationMin} min`} />
                <InfoRow icon="🦷" label="Treatment" value={appt.title} />
                {appt.patient.email && (
                  <InfoRow icon="📧" label="Email"
                    value={<a href={`mailto:${appt.patient.email}`} className="text-primary hover:underline">{appt.patient.email}</a>}
                    fullWidth />
                )}
                {appt.notes && <InfoRow icon="📋" label="Notes" value={appt.notes} fullWidth />}
                {appt.description && <InfoRow icon="📝" label="Description" value={appt.description} fullWidth />}
                <InfoRow icon="📊" label="Status" value={<StatusBadge status={appt.status} />} />
                <InfoRow icon="🕐" label="Created" value={formatDateTime(appt.createdAt)} />
              </div>

              {/* Reminder History */}
              {appt.reminders.length > 0 && (
                <div className="px-6 pb-6">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <span>📨</span> Reminder History
                  </h3>
                  <div className="rounded-xl border border-border overflow-hidden">
                    <table className="min-w-full divide-y divide-border text-xs">
                      <thead className="bg-muted/50">
                        <tr>
                          {["Sent At", "Type", "Delivered?", "Patient Response"].map(h => (
                            <th key={h} className="px-3 py-2 text-left font-medium text-muted-foreground">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="bg-card divide-y divide-border/50">
                        {appt.reminders.map(r => (
                          <tr key={r.id}>
                            <td className="px-3 py-2 text-muted-foreground">{r.sentAt ? formatDateTime(r.sentAt) : "—"}</td>
                            <td className="px-3 py-2 text-muted-foreground">{REMINDER_TYPE_LABELS[r.type] ?? r.type}</td>
                            <td className="px-3 py-2">{r.deliveredAt ? <span className="text-green-600">✅ Yes</span> : <span className="text-muted-foreground">—</span>}</td>
                            <td className="px-3 py-2 text-muted-foreground">{r.readAt ? `Read at ${formatTime(r.readAt)}` : "—"}</td>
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

        {/* Action buttons */}
        {!loading && appt && (
          <div className="px-6 py-4 border-t border-border bg-background">
            <p className="text-xs text-muted-foreground mb-3 font-medium">Update Status</p>
            <div className="grid grid-cols-2 gap-2">
              {STATUS_ACTIONS.filter(a => a.status !== appt.status).map(action => (
                <button
                  key={action.status}
                  onClick={() => changeStatus(action.status)}
                  disabled={!!updating}
                  className={cn(
                    "flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] disabled:opacity-60",
                    action.classes
                  )}
                >
                  {updating === action.status
                    ? <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    : <span>{action.icon}</span>}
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

function InfoRow({ icon, label, value, fullWidth }: {
  icon: string;
  label: string;
  value: React.ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-0.5", fullWidth && "col-span-2")}>
      <p className="text-xs text-muted-foreground">{icon} {label}</p>
      <div className="text-sm font-medium text-foreground">{value}</div>
    </div>
  );
}
