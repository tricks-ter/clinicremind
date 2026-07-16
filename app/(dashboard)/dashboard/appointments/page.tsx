import type { Metadata } from "next";
import {
  Calendar,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Bell,
  Edit,
  Trash2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Appointments",
};

type AppointmentStatus = "confirmed" | "pending" | "cancelled" | "completed";

interface Appointment {
  id: string;
  patient: string;
  initials: string;
  phone: string;
  date: string;
  time: string;
  type: string;
  doctor: string;
  status: AppointmentStatus;
  remindersSent: number;
}

const appointments: Appointment[] = [
  {
    id: "APT-001",
    patient: "Alice Johnson",
    initials: "AJ",
    phone: "+1 (555) 234-5678",
    date: "2026-07-17",
    time: "09:00 AM",
    type: "General Check-up",
    doctor: "Dr. Smith",
    status: "confirmed",
    remindersSent: 2,
  },
  {
    id: "APT-002",
    patient: "Robert Chen",
    initials: "RC",
    phone: "+1 (555) 345-6789",
    date: "2026-07-17",
    time: "09:30 AM",
    type: "Follow-up",
    doctor: "Dr. Smith",
    status: "confirmed",
    remindersSent: 1,
  },
  {
    id: "APT-003",
    patient: "Maria Garcia",
    initials: "MG",
    phone: "+1 (555) 456-7890",
    date: "2026-07-17",
    time: "10:00 AM",
    type: "Consultation",
    doctor: "Dr. Patel",
    status: "pending",
    remindersSent: 0,
  },
  {
    id: "APT-004",
    patient: "James Wilson",
    initials: "JW",
    phone: "+1 (555) 567-8901",
    date: "2026-07-17",
    time: "10:30 AM",
    type: "Vaccination",
    doctor: "Dr. Smith",
    status: "confirmed",
    remindersSent: 2,
  },
  {
    id: "APT-005",
    patient: "Linda Taylor",
    initials: "LT",
    phone: "+1 (555) 678-9012",
    date: "2026-07-17",
    time: "11:00 AM",
    type: "Blood Test",
    doctor: "Dr. Patel",
    status: "cancelled",
    remindersSent: 1,
  },
  {
    id: "APT-006",
    patient: "Michael Brown",
    initials: "MB",
    phone: "+1 (555) 789-0123",
    date: "2026-07-18",
    time: "02:00 PM",
    type: "Physiotherapy",
    doctor: "Dr. Lee",
    status: "pending",
    remindersSent: 0,
  },
  {
    id: "APT-007",
    patient: "Sarah Davis",
    initials: "SD",
    phone: "+1 (555) 890-1234",
    date: "2026-07-18",
    time: "03:00 PM",
    type: "Dental Check",
    doctor: "Dr. Lee",
    status: "completed",
    remindersSent: 3,
  },
  {
    id: "APT-008",
    patient: "Kevin Martinez",
    initials: "KM",
    phone: "+1 (555) 901-2345",
    date: "2026-07-19",
    time: "10:00 AM",
    type: "Eye Exam",
    doctor: "Dr. Smith",
    status: "confirmed",
    remindersSent: 1,
  },
];

const statusConfig: Record<
  AppointmentStatus,
  { label: string; icon: React.ElementType; className: string }
> = {
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
    className: "bg-secondary-50 text-secondary-700",
  },
  pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-50 text-amber-700",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    className: "bg-red-50 text-red-700",
  },
  completed: {
    label: "Completed",
    icon: CalendarCheck,
    className: "bg-indigo-50 text-indigo-700",
  },
};

const statusCounts = {
  all: appointments.length,
  confirmed: appointments.filter((a) => a.status === "confirmed").length,
  pending: appointments.filter((a) => a.status === "pending").length,
  cancelled: appointments.filter((a) => a.status === "cancelled").length,
  completed: appointments.filter((a) => a.status === "completed").length,
};

export default function AppointmentsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and track all clinic appointments
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            <Calendar className="h-4 w-4" />
            Export
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-700">
            <Plus className="h-4 w-4" />
            New appointment
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 rounded-xl border border-border bg-muted/50 p-1 w-fit">
        {(
          [
            { key: "all", label: "All" },
            { key: "confirmed", label: "Confirmed" },
            { key: "pending", label: "Pending" },
            { key: "completed", label: "Completed" },
            { key: "cancelled", label: "Cancelled" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              tab.key === "all"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            <span
              className={`rounded-full px-1.5 py-0.5 text-xs font-semibold ${
                tab.key === "all"
                  ? "bg-primary-100 text-primary-700"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {statusCounts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Search and filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search by patient name, ID, or type…"
            className="w-full rounded-lg border border-input bg-background py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      {/* Appointments table */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-input accent-primary-600"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Patient
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                  Date &amp; Time
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">
                  Type
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:table-cell">
                  Doctor
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                  Reminders
                </th>
                <th className="px-4 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {appointments.map((appt) => {
                const status = statusConfig[appt.status];
                const StatusIcon = status.icon;
                return (
                  <tr
                    key={appt.id}
                    className="group transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-input accent-primary-600"
                      />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                          {appt.initials}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">
                            {appt.patient}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {appt.phone}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3.5 sm:table-cell">
                      <div className="text-sm text-foreground">
                        {new Date(appt.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {appt.time}
                      </div>
                    </td>
                    <td className="hidden px-4 py-3.5 md:table-cell">
                      <span className="text-sm text-foreground">
                        {appt.type}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3.5 lg:table-cell">
                      <span className="text-sm text-foreground">
                        {appt.doctor}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3.5 sm:table-cell">
                      <div className="flex items-center gap-1.5">
                        <Bell className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {appt.remindersSent}x
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <button className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-primary-50 hover:text-primary-600">
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-primary-50 hover:text-primary-600">
                          <Bell className="h-3.5 w-3.5" />
                        </button>
                        <button className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <button className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-accent">
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-border px-6 py-4">
          <div className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">1–8</span> of{" "}
            <span className="font-medium text-foreground">248</span> appointments
          </div>
          <div className="flex items-center gap-1">
            <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-40">
              <ChevronLeft className="h-4 w-4" />
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  page === 1
                    ? "bg-primary-600 text-white"
                    : "border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {page}
              </button>
            ))}
            <span className="px-1 text-muted-foreground">…</span>
            <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              31
            </button>
            <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
