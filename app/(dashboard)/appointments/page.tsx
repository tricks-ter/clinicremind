import type { Metadata } from "next";
import {
  CalendarCheck,
  Plus,
  Search,
  Filter,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

export const metadata: Metadata = { title: "Appointments" };

type AppointmentStatus = "confirmed" | "pending" | "cancelled" | "completed";

interface Appointment {
  id: string;
  patient: string;
  phone: string;
  date: string;
  time: string;
  type: string;
  doctor: string;
  status: AppointmentStatus;
  reminderSent: boolean;
}

const appointments: Appointment[] = [
  {
    id: "1",
    patient: "Maria Santos",
    phone: "+55 11 9 8765-4321",
    date: "2024-01-15",
    time: "09:00",
    type: "General Consultation",
    doctor: "Dr. Alves",
    status: "confirmed",
    reminderSent: true,
  },
  {
    id: "2",
    patient: "João Oliveira",
    phone: "+55 11 9 9876-5432",
    date: "2024-01-15",
    time: "09:30",
    type: "Follow-up",
    doctor: "Dr. Lima",
    status: "pending",
    reminderSent: false,
  },
  {
    id: "3",
    patient: "Ana Costa",
    phone: "+55 11 9 8765-1234",
    date: "2024-01-15",
    time: "10:00",
    type: "Pediatrics",
    doctor: "Dr. Alves",
    status: "confirmed",
    reminderSent: true,
  },
  {
    id: "4",
    patient: "Carlos Pereira",
    phone: "+55 11 9 5432-1098",
    date: "2024-01-15",
    time: "11:00",
    type: "Cardiology",
    doctor: "Dr. Mota",
    status: "cancelled",
    reminderSent: false,
  },
  {
    id: "5",
    patient: "Fernanda Lima",
    phone: "+55 11 9 3456-7890",
    date: "2024-01-16",
    time: "14:00",
    type: "Dermatology",
    doctor: "Dr. Alves",
    status: "pending",
    reminderSent: false,
  },
  {
    id: "6",
    patient: "Roberto Silva",
    phone: "+55 11 9 2345-6789",
    date: "2024-01-16",
    time: "15:30",
    type: "Orthopedics",
    doctor: "Dr. Lima",
    status: "completed",
    reminderSent: true,
  },
];

const statusConfig: Record<AppointmentStatus, { label: string; icon: typeof CheckCircle2; className: string }> = {
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
    className: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  },
  pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-100 text-amber-700 border border-amber-200",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    className: "bg-red-100 text-red-700 border border-red-200",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    className: "bg-slate-100 text-slate-600 border border-slate-200",
  },
};

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function AppointmentsPage() {
  const total = appointments.length;
  const confirmed = appointments.filter((a) => a.status === "confirmed").length;
  const pending = appointments.filter((a) => a.status === "pending").length;
  const cancelled = appointments.filter((a) => a.status === "cancelled").length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Appointments
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and track all patient appointments.
          </p>
        </div>
        <button className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          New Appointment
        </button>
      </div>

      {/* Summary chips */}
      <div className="flex flex-wrap gap-3">
        {[
          { label: "Total", count: total, className: "bg-card border border-border text-foreground" },
          { label: "Confirmed", count: confirmed, className: "bg-emerald-50 border border-emerald-200 text-emerald-700" },
          { label: "Pending", count: pending, className: "bg-amber-50 border border-amber-200 text-amber-700" },
          { label: "Cancelled", count: cancelled, className: "bg-red-50 border border-red-200 text-red-700" },
        ].map((chip) => (
          <span
            key={chip.label}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium shadow-sm ${chip.className}`}
          >
            <span className="font-bold">{chip.count}</span>
            {chip.label}
          </span>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search by patient name or phone…"
            className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <button className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm transition-colors hover:bg-accent">
          <Filter className="h-4 w-4" />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Patient
                </th>
                <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell">
                  Date &amp; Time
                </th>
                <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell">
                  Type
                </th>
                <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground xl:table-cell">
                  Doctor
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Status
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Reminder
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {appointments.map((appt) => {
                const { label, icon: StatusIcon, className } = statusConfig[appt.status];
                return (
                  <tr
                    key={appt.id}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                          {appt.patient
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()
                            .slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{appt.patient}</p>
                          <p className="text-xs text-muted-foreground">{appt.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      <p>{formatDate(appt.date)}</p>
                      <p className="text-xs">{appt.time}</p>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                      {appt.type}
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground xl:table-cell">
                      {appt.doctor}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {appt.reminderSent ? (
                        <span className="flex items-center gap-1 text-xs text-emerald-600">
                          <MessageCircle className="h-3 w-3" />
                          Sent
                        </span>
                      ) : (
                        <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                          <MessageCircle className="h-3 w-3" />
                          Send
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="rounded px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10 transition-colors">
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
          Showing {appointments.length} appointments
        </div>
      </div>
    </div>
  );
}
