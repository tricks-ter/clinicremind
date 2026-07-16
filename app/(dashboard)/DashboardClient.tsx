"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { AppointmentTable } from "@/components/appointments/AppointmentTable";
import { AppointmentDetailPanel } from "@/components/appointments/AppointmentDetailPanel";
import { CreateAppointmentModal } from "@/components/appointments/CreateAppointmentModal";
import { CancelModal } from "@/components/appointments/CancelModal";
import { useToast } from "@/components/ui/Toast";

interface Stats {
  total: number;
  confirmed: number;
  pending: number;
  cancelled: number;
}

interface AppointmentWithRelations {
  id: string;
  date: string;
  duration: number;
  treatment: string;
  status: string;
  notes?: string | null;
  patient: { id: string; name: string; phone: string; email?: string | null };
  doctor: { id: string; name: string; specialty?: string | null };
  clinic: { id: string; name: string };
}

interface DashboardClientProps {
  initialAppointments: AppointmentWithRelations[];
  initialStats: Stats;
  doctors: Array<{ id: string; name: string; specialty?: string | null }>;
}

export function DashboardClient({
  initialAppointments,
  initialStats,
  doctors: _doctors,
}: DashboardClientProps) {
  const [appointments, setAppointments] =
    useState<AppointmentWithRelations[]>(initialAppointments);
  const [stats, setStats] = useState<Stats>(initialStats);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const { showToast, ToastContainer } = useToast();

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const [appRes, statsRes] = await Promise.all([
        fetch("/api/appointments?dateRange=today&limit=50"),
        fetch("/api/appointments?dateRange=today&limit=1"),
      ]);
      const { appointments: appts } = await appRes.json();

      const now = new Date();
      const start = new Date(now);
      start.setHours(0, 0, 0, 0);
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);

      const confirmed = appts.filter((a: AppointmentWithRelations) => a.status === "CONFIRMED").length;
      const pending = appts.filter((a: AppointmentWithRelations) => a.status === "PENDING").length;
      const cancelled = appts.filter(
        (a: AppointmentWithRelations) => a.status === "CANCELLED" || a.status === "NO_SHOW"
      ).length;

      setAppointments(appts);
      setStats({ total: appts.length, confirmed, pending, cancelled });
    } catch (err) {
      console.error(err);
    } finally {
      setRefreshing(false);
    }
  }, []);

  async function quickConfirm(id: string) {
    try {
      await fetch(`/api/appointments/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "CONFIRMED" }),
      });
      showToast("Appointment confirmed!", "success");
      refresh();
    } catch {
      showToast("Failed to confirm", "error");
    }
  }

  function handleCreateSuccess() {
    showToast("Appointment created! Reminder will be sent automatically.", "success");
    refresh();
  }

  function handleCancelSuccess() {
    showToast("Appointment cancelled.", "info");
    refresh();
  }

  const statCards = [
    {
      label: "Today's Appointments",
      value: stats.total,
      icon: "📅",
      iconBg: "bg-blue-100",
      valueColor: "text-blue-700",
      link: "/appointments",
      linkLabel: "View All",
    },
    {
      label: "Confirmed",
      value: stats.confirmed,
      icon: "✓",
      iconBg: "bg-green-100",
      valueColor: "text-green-700",
    },
    {
      label: "Pending Response",
      value: stats.pending,
      icon: "⏳",
      iconBg: "bg-yellow-100",
      valueColor: "text-yellow-700",
    },
    {
      label: "Cancelled / No-Shows",
      value: stats.cancelled,
      icon: "✗",
      iconBg: "bg-red-100",
      valueColor: "text-red-700",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        {refreshing && (
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-lg ${card.iconBg}`}
              >
                {card.icon}
              </div>
              {card.link && (
                <Link
                  href={card.link}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium hidden sm:block"
                >
                  {card.linkLabel} →
                </Link>
              )}
            </div>
            <p
              className={`text-3xl sm:text-4xl font-bold ${card.valueColor} leading-none mb-1`}
            >
              {card.value}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium leading-tight">
              {card.label}
            </p>
          </div>
        ))}
      </div>

      {/* Today's Schedule */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Today&apos;s Schedule</h3>
          <span className="text-sm text-gray-500">{appointments.length} appointments</span>
        </div>
        <div className="p-4 sm:p-6">
          <AppointmentTable
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            appointments={appointments as unknown as any[]}
            onView={setDetailId}
            onConfirm={quickConfirm}
            onCancel={setCancelId}
          />
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="hidden sm:flex items-center gap-3 pb-4">
        <button
          onClick={() => setCreateOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Appointment
        </button>
        <Link
          href="/appointments"
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <span>📅</span> Calendar View
        </Link>
        <Link
          href="/appointments?focus=search"
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <span>🔍</span> Search Patients
        </Link>
      </div>

      {/* Floating Action Button (mobile) */}
      <button
        onClick={() => setCreateOpen(true)}
        className="sm:hidden fixed bottom-6 right-6 z-30 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center text-2xl"
        aria-label="New Appointment"
      >
        +
      </button>

      {/* Modals & Panels */}
      <CreateAppointmentModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSuccess={handleCreateSuccess}
      />

      <AppointmentDetailPanel
        appointmentId={detailId}
        onClose={() => setDetailId(null)}
        onStatusChange={() => {
          refresh();
          showToast("Status updated!", "success");
        }}
      />

      <CancelModal
        appointmentId={cancelId}
        onClose={() => setCancelId(null)}
        onSuccess={handleCancelSuccess}
      />

      <ToastContainer />
    </div>
  );
}
