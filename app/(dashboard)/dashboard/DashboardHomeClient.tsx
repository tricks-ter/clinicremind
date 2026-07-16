"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Clock, XCircle, Plus, Search } from "lucide-react";
import { AppointmentTable } from "@/components/appointments/AppointmentTable";
import { AppointmentDetailPanel } from "@/components/appointments/AppointmentDetailPanel";
import { CreateAppointmentModal } from "@/components/appointments/CreateAppointmentModal";
import { CancelModal } from "@/components/appointments/CancelModal";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import type { Appointment, Patient, Clinic, Reminder } from "@prisma/client";

type AppointmentRow = Appointment & { patient: Patient; clinic: Clinic; reminders?: Reminder[] };

interface Stats { todayTotal: number; confirmed: number; pending: number; cancelled: number }

interface Props {
  initialAppointments: AppointmentRow[];
  stats: Stats;
}

export function DashboardHomeClient({ initialAppointments, stats: initialStats }: Props) {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [stats, setStats] = useState(initialStats);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const { toast } = useToast();

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/appointments?dateRange=today&limit=50");
      const { appointments: appts } = await res.json();
      setAppointments(appts);
      const confirmed = appts.filter((a: AppointmentRow) => a.status === "CONFIRMED").length;
      const pending = appts.filter((a: AppointmentRow) => a.status === "PENDING").length;
      const cancelled = appts.filter(
        (a: AppointmentRow) => a.status === "CANCELLED" || a.status === "NO_SHOW"
      ).length;
      setStats({ todayTotal: appts.length, confirmed, pending, cancelled });
    } finally {
      setRefreshing(false);
    }
  }, []);

  async function quickConfirm(id: string) {
    await fetch(`/api/appointments/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "CONFIRMED" }),
    });
    toast({ title: "Confirmed!", description: "Appointment has been confirmed." });
    refresh();
  }

  const statCards = [
    { title: "Today's Appointments", value: stats.todayTotal, Icon: Calendar, iconBg: "bg-blue-50", iconColor: "text-blue-600" },
    { title: "Confirmed", value: stats.confirmed, Icon: CheckCircle2, iconBg: "bg-green-50", iconColor: "text-green-600" },
    { title: "Pending Response", value: stats.pending, Icon: Clock, iconBg: "bg-yellow-50", iconColor: "text-yellow-600" },
    { title: "Cancelled / No-Shows", value: stats.cancelled, Icon: XCircle, iconBg: "bg-red-50", iconColor: "text-red-600" },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Overview</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        {refreshing && <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map(({ title, value, Icon, iconBg, iconColor }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              {title === "Today's Appointments" && (
                <Link href="/dashboard/appointments" className="text-xs text-primary hover:underline hidden sm:block">
                  View All →
                </Link>
              )}
            </div>
            <p className="text-3xl font-bold text-foreground leading-none mb-1">{value}</p>
            <p className="text-sm text-muted-foreground">{title}</p>
          </div>
        ))}
      </div>

      {/* Today's Schedule */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Today&apos;s Schedule</h2>
          <span className="text-sm text-muted-foreground">{appointments.length} appointments</span>
        </div>
        <div className="p-4 sm:p-5">
          <AppointmentTable
            appointments={appointments}
            onView={setDetailId}
            onConfirm={quickConfirm}
            onCancel={setCancelId}
          />
        </div>
      </div>

      {/* Quick Actions (desktop) */}
      <div className="hidden sm:flex items-center gap-3">
        <button
          onClick={() => setCreateOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          New Appointment
        </button>
        <Link
          href="/dashboard/appointments"
          className="flex items-center gap-2 px-5 py-2.5 bg-card border border-border text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-colors"
        >
          <Calendar className="w-4 h-4" />
          Calendar View
        </Link>
        <Link
          href="/dashboard/appointments?focus=search"
          className="flex items-center gap-2 px-5 py-2.5 bg-card border border-border text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-colors"
        >
          <Search className="w-4 h-4" />
          Search Patients
        </Link>
      </div>

      {/* Mobile FAB */}
      <button
        onClick={() => setCreateOpen(true)}
        className="sm:hidden fixed bottom-20 right-6 z-30 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-all active:scale-95 flex items-center justify-center"
        aria-label="New Appointment"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modals */}
      <CreateAppointmentModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSuccess={() => {
          toast({ title: "Appointment created!", description: "Reminder will be sent automatically." });
          refresh();
        }}
      />
      <AppointmentDetailPanel
        appointmentId={detailId}
        onClose={() => setDetailId(null)}
        onStatusChange={() => { toast({ title: "Status updated!" }); refresh(); }}
      />
      <CancelModal
        appointmentId={cancelId}
        onClose={() => setCancelId(null)}
        onSuccess={() => { toast({ title: "Appointment cancelled." }); refresh(); }}
      />
      <Toaster />
    </div>
  );
}
