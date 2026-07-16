import type { Metadata } from "next";
import {
  CalendarCheck,
  Users,
  MessageCircle,
  TrendingUp,
  ArrowUpRight,
  Clock,
} from "lucide-react";

export const metadata: Metadata = { title: "Dashboard" };

const stats = [
  {
    label: "Appointments Today",
    value: "12",
    change: "+2 from yesterday",
    trend: "up",
    icon: CalendarCheck,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    label: "Active Patients",
    value: "248",
    change: "+14 this month",
    trend: "up",
    icon: Users,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
  },
  {
    label: "Reminders Sent",
    value: "1,034",
    change: "+89 this week",
    trend: "up",
    icon: MessageCircle,
    iconColor: "text-sky-600",
    iconBg: "bg-sky-100",
  },
  {
    label: "Show-up Rate",
    value: "94%",
    change: "+6% vs last month",
    trend: "up",
    icon: TrendingUp,
    iconColor: "text-violet-600",
    iconBg: "bg-violet-100",
  },
];

const upcomingAppointments = [
  {
    id: "1",
    patient: "Maria Santos",
    time: "09:00 AM",
    type: "General Consultation",
    status: "confirmed",
    phone: "+55 11 9 8765-4321",
  },
  {
    id: "2",
    patient: "João Oliveira",
    time: "09:30 AM",
    type: "Follow-up",
    status: "pending",
    phone: "+55 11 9 9876-5432",
  },
  {
    id: "3",
    patient: "Ana Costa",
    time: "10:00 AM",
    type: "Pediatrics",
    status: "confirmed",
    phone: "+55 11 9 8765-1234",
  },
  {
    id: "4",
    patient: "Carlos Pereira",
    time: "11:00 AM",
    type: "Cardiology",
    status: "pending",
    phone: "+55 11 9 5432-1098",
  },
];

const statusStyles: Record<string, string> = {
  confirmed:
    "bg-emerald-100 text-emerald-700 border border-emerald-200",
  pending:
    "bg-amber-100 text-amber-700 border border-amber-200",
  cancelled:
    "bg-red-100 text-red-700 border border-red-200",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Good morning 👋
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening at your clinic today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.iconBg}`}
                >
                  <Icon className={`h-5 w-5 ${stat.iconColor}`} />
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-emerald-600">
                <ArrowUpRight className="h-3 w-3" />
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* Upcoming appointments */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <h2 className="font-semibold text-foreground">
              Upcoming Appointments
            </h2>
          </div>
          <a
            href="/appointments"
            className="text-xs font-medium text-primary hover:text-primary/80 hover:underline"
          >
            View all
          </a>
        </div>
        <div className="divide-y divide-border">
          {upcomingAppointments.map((appt) => (
            <div
              key={appt.id}
              className="flex items-center justify-between px-6 py-4 hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {appt.patient
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {appt.patient}
                  </p>
                  <p className="text-xs text-muted-foreground">{appt.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden text-sm text-muted-foreground sm:block">
                  {appt.time}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[appt.status]}`}
                >
                  {appt.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
