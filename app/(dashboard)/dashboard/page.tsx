import type { Metadata } from "next";
import {
  Calendar,
  Users,
  MessageSquare,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Clock,
  Bell,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
};

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "up" | "down" | "neutral";
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

function StatCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  iconColor,
  iconBg,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
          <p
            className={`mt-1 flex items-center gap-1 text-sm font-medium ${
              changeType === "up"
                ? "text-secondary-600"
                : changeType === "down"
                  ? "text-destructive"
                  : "text-muted-foreground"
            }`}
          >
            {changeType === "up" && "↑"}
            {changeType === "down" && "↓"}
            {change}
          </p>
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}

const stats: StatCardProps[] = [
  {
    title: "Today's appointments",
    value: "24",
    change: "+4 from yesterday",
    changeType: "up",
    icon: Calendar,
    iconColor: "text-primary-600",
    iconBg: "bg-primary-50",
  },
  {
    title: "Reminders sent",
    value: "187",
    change: "+12% this week",
    changeType: "up",
    icon: MessageSquare,
    iconColor: "text-secondary-600",
    iconBg: "bg-secondary-50",
  },
  {
    title: "Active patients",
    value: "1,284",
    change: "+23 this month",
    changeType: "up",
    icon: Users,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-50",
  },
  {
    title: "No-show rate",
    value: "8.2%",
    change: "−3.1% vs last month",
    changeType: "up",
    icon: TrendingUp,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
  },
];

interface AppointmentRow {
  id: string;
  patient: string;
  initials: string;
  time: string;
  type: string;
  status: "confirmed" | "pending" | "cancelled";
  reminderSent: boolean;
}

const todayAppointments: AppointmentRow[] = [
  {
    id: "1",
    patient: "Alice Johnson",
    initials: "AJ",
    time: "09:00 AM",
    type: "General Check-up",
    status: "confirmed",
    reminderSent: true,
  },
  {
    id: "2",
    patient: "Robert Chen",
    initials: "RC",
    time: "09:30 AM",
    type: "Follow-up",
    status: "confirmed",
    reminderSent: true,
  },
  {
    id: "3",
    patient: "Maria Garcia",
    initials: "MG",
    time: "10:00 AM",
    type: "Consultation",
    status: "pending",
    reminderSent: false,
  },
  {
    id: "4",
    patient: "James Wilson",
    initials: "JW",
    time: "10:30 AM",
    type: "Vaccination",
    status: "confirmed",
    reminderSent: true,
  },
  {
    id: "5",
    patient: "Linda Taylor",
    initials: "LT",
    time: "11:00 AM",
    type: "Blood Test",
    status: "cancelled",
    reminderSent: true,
  },
];

const statusConfig = {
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
};

export default function DashboardHomePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Good morning, Jane 👋
          </h1>
          <p className="mt-1 text-muted-foreground">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-700">
          <Calendar className="h-4 w-4" />
          New appointment
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's appointments table */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-base font-semibold text-foreground">
                Today&apos;s appointments
              </h2>
              <a
                href="/dashboard/appointments"
                className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                View all
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="divide-y divide-border">
              {todayAppointments.map((appt) => {
                const status = statusConfig[appt.status];
                const StatusIcon = status.icon;
                return (
                  <div
                    key={appt.id}
                    className="flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-muted/40"
                  >
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                      {appt.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-foreground">
                        {appt.patient}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {appt.type}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {appt.time}
                    </div>
                    <div
                      className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      <StatusIcon className="h-3 w-3" />
                      {status.label}
                    </div>
                    <div className="hidden sm:block">
                      {appt.reminderSent ? (
                        <span className="flex items-center gap-1 text-xs text-secondary-600">
                          <Bell className="h-3 w-3" />
                          Sent
                        </span>
                      ) : (
                        <button className="flex items-center gap-1 rounded text-xs text-amber-600 hover:text-amber-700">
                          <Bell className="h-3 w-3" />
                          Send
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick stats panel */}
        <div className="space-y-6">
          {/* Reminder delivery stats */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-base font-semibold text-foreground">
              Reminder delivery
            </h2>
            <div className="space-y-4">
              {[
                { label: "Delivered", value: 162, total: 187, color: "bg-secondary-500" },
                { label: "Read", value: 139, total: 187, color: "bg-primary-500" },
                { label: "Confirmed", value: 98, total: 187, color: "bg-indigo-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium text-foreground">
                      {item.value}{" "}
                      <span className="text-muted-foreground">
                        ({Math.round((item.value / item.total) * 100)}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all`}
                      style={{ width: `${(item.value / item.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming reminders */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-base font-semibold text-foreground">
              Upcoming reminders
            </h2>
            <ul className="space-y-3">
              {[
                { time: "In 2 hours", patient: "Tom Baker", type: "48h reminder" },
                { time: "In 4 hours", patient: "Susan Park", type: "24h reminder" },
                { time: "Tomorrow 9am", patient: "David Lee", type: "48h reminder" },
              ].map((reminder, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg bg-muted/50 px-3 py-2.5"
                >
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary-100">
                    <Bell className="h-3.5 w-3.5 text-primary-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-foreground">
                      {reminder.patient}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{reminder.time}</span>
                      <span>·</span>
                      <span>{reminder.type}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
