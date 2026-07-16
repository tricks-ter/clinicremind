"use client";

import { useState, useCallback, useEffect } from "react";
import { Plus, Search } from "lucide-react";
import { AppointmentTable } from "@/components/appointments/AppointmentTable";
import { AppointmentDetailPanel } from "@/components/appointments/AppointmentDetailPanel";
import { CreateAppointmentModal } from "@/components/appointments/CreateAppointmentModal";
import { CancelModal } from "@/components/appointments/CancelModal";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import type { Appointment, Patient, Clinic, Reminder } from "@prisma/client";
import type { AppointmentFilters } from "@/lib/actions/appointments";
import type { AppointmentStatus } from "@/types";

type AppointmentRow = Appointment & { patient: Patient; clinic: Clinic; reminders?: Reminder[] };

interface Props {
  initialAppointments: AppointmentRow[];
  initialTotal: number;
  initialPages: number;
  initialPage: number;
  initialLimit: number;
  doctors: string[];
  initialFilters: AppointmentFilters;
}

const DATE_RANGES = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "custom", label: "Custom" },
];

const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "All Statuses" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "PENDING", label: "Pending" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "COMPLETED", label: "Completed" },
  { value: "NO_SHOW", label: "No Show" },
];

const LIMITS = [10, 25, 50];

export function AppointmentsListClient({
  initialAppointments,
  initialTotal,
  initialPages,
  initialPage,
  initialLimit,
  doctors,
  initialFilters,
}: Props) {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [total, setTotal] = useState(initialTotal);
  const [pages, setPages] = useState(initialPages);
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const [dateRange, setDateRange] = useState<"today" | "week" | "month" | "custom">(
    (initialFilters.dateRange as "today" | "week" | "month" | "custom") ?? "today"
  );
  const [startDate, setStartDate] = useState(initialFilters.startDate ?? "");
  const [endDate, setEndDate] = useState(initialFilters.endDate ?? "");
  const [doctorName, setDoctorName] = useState(initialFilters.doctorName ?? "");
  const [status, setStatus] = useState(initialFilters.status ?? "");
  const [searchInput, setSearchInput] = useState(initialFilters.search ?? "");
  const [search, setSearch] = useState(initialFilters.search ?? "");

  const [detailId, setDetailId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { toast } = useToast();

  const buildParams = useCallback((overrides: Record<string, string | number> = {}) => {
    const merged = {
      dateRange,
      page: page.toString(),
      limit: limit.toString(),
      ...(doctorName && { doctorName }),
      ...(status && { status }),
      ...(search && { search }),
      ...(dateRange === "custom" && startDate && { startDate }),
      ...(dateRange === "custom" && endDate && { endDate }),
    };
    Object.entries(overrides).forEach(([k, v]) => (merged as Record<string, string>)[k] = String(v));
    return new URLSearchParams(merged as Record<string, string>).toString();
  }, [dateRange, page, limit, doctorName, status, search, startDate, endDate]);

  const fetchData = useCallback(async (overrides: Record<string, string | number> = {}) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/appointments?${buildParams(overrides)}`);
      const data = await res.json();
      setAppointments(data.appointments);
      setTotal(data.total);
      setPages(data.pages);
    } finally {
      setLoading(false);
    }
  }, [buildParams]);

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
      fetchData({ search: searchInput, page: 1 });
    }, 400);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  function applyFilter(key: string, value: string) {
    setPage(1);
    if (key === "dateRange") setDateRange(value as "today" | "week" | "month" | "custom");
    if (key === "doctorName") setDoctorName(value);
    if (key === "status") setStatus(value as AppointmentStatus | "");
    if (key === "startDate") setStartDate(value);
    if (key === "endDate") setEndDate(value);
    fetchData({ [key]: value, page: 1 });
  }

  async function quickConfirm(id: string) {
    await fetch(`/api/appointments/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "CONFIRMED" }),
    });
    toast({ title: "Confirmed!" });
    fetchData();
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{total} appointment{total !== 1 ? "s" : ""}</p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          New Appointment
        </button>
      </div>

      {/* Filter Bar */}
      <div className="rounded-xl border border-border bg-card shadow-sm p-4 sm:p-5 space-y-3">
        {/* Date Range Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {DATE_RANGES.map(opt => (
            <button
              key={opt.value}
              onClick={() => applyFilter("dateRange", opt.value)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors min-h-[36px]",
                dateRange === opt.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Custom date range */}
        {dateRange === "custom" && (
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">From</span>
              <input type="date" value={startDate} onChange={e => applyFilter("startDate", e.target.value)}
                className="px-3 py-1.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">To</span>
              <input type="date" value={endDate} onChange={e => applyFilter("endDate", e.target.value)}
                className="px-3 py-1.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
        )}

        {/* Dropdowns + Search */}
        <div className="flex flex-wrap gap-3">
          <select
            value={doctorName}
            onChange={e => applyFilter("doctorName", e.target.value)}
            className="px-3 py-2 border border-input rounded-xl text-sm bg-background text-foreground min-w-[140px] focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">All Doctors</option>
            {doctors.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          <select
            value={status}
            onChange={e => applyFilter("status", e.target.value)}
            className="px-3 py-2 border border-input rounded-xl text-sm bg-background text-foreground min-w-[140px] focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {STATUS_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search patient name or phone..."
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="p-4 sm:p-5">
          <AppointmentTable
            appointments={appointments}
            onView={setDetailId}
            onConfirm={quickConfirm}
            onCancel={setCancelId}
            loading={loading}
          />
        </div>

        {/* Pagination */}
        {total > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-5 py-4 border-t border-border bg-muted/30">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Per page:</span>
              {LIMITS.map(l => (
                <button
                  key={l}
                  onClick={() => { setLimit(l); setPage(1); fetchData({ limit: l, page: 1 }); }}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-sm min-h-[32px] transition-colors",
                    limit === l ? "bg-primary text-primary-foreground font-medium" : "hover:bg-muted"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 text-sm">
              <span className="text-muted-foreground mr-2">
                {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
              </span>
              <button
                onClick={() => { const p = page - 1; setPage(p); fetchData({ page: p }); }}
                disabled={page <= 1}
                className="p-1.5 rounded-lg hover:bg-muted disabled:opacity-40 min-w-[36px] min-h-[36px] flex items-center justify-center"
              >
                ‹
              </button>
              {[...Array(Math.min(pages, 7))].map((_, i) => {
                const p = i + 1;
                return (
                  <button
                    key={p}
                    onClick={() => { setPage(p); fetchData({ page: p }); }}
                    className={cn(
                      "w-8 h-8 rounded-lg text-sm transition-colors",
                      page === p ? "bg-primary text-primary-foreground font-semibold" : "hover:bg-muted"
                    )}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                onClick={() => { const p = page + 1; setPage(p); fetchData({ page: p }); }}
                disabled={page >= pages}
                className="p-1.5 rounded-lg hover:bg-muted disabled:opacity-40 min-w-[36px] min-h-[36px] flex items-center justify-center"
              >
                ›
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile FAB */}
      <button
        onClick={() => setCreateOpen(true)}
        className="sm:hidden fixed bottom-20 right-6 z-30 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center"
        aria-label="New Appointment"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modals & Panels */}
      <CreateAppointmentModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSuccess={() => {
          toast({ title: "Appointment created!", description: "Reminder will be sent automatically." });
          fetchData();
        }}
      />
      <AppointmentDetailPanel
        appointmentId={detailId}
        onClose={() => setDetailId(null)}
        onStatusChange={() => { toast({ title: "Status updated!" }); fetchData(); }}
      />
      <CancelModal
        appointmentId={cancelId}
        onClose={() => setCancelId(null)}
        onSuccess={() => { toast({ title: "Appointment cancelled." }); fetchData(); }}
      />
      <Toaster />
    </div>
  );
}
