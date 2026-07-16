"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppointmentTable } from "@/components/appointments/AppointmentTable";
import { AppointmentDetailPanel } from "@/components/appointments/AppointmentDetailPanel";
import { CreateAppointmentModal } from "@/components/appointments/CreateAppointmentModal";
import { CancelModal } from "@/components/appointments/CancelModal";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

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

interface Doctor {
  id: string;
  name: string;
  specialty?: string | null;
}

interface Filters {
  dateRange: string;
  startDate?: string;
  endDate?: string;
  doctorId?: string;
  status?: string;
  search?: string;
  page: number;
  limit: number;
}

interface AppointmentsClientProps {
  initialAppointments: AppointmentWithRelations[];
  initialTotal: number;
  initialPages: number;
  initialPage: number;
  initialLimit: number;
  doctors: Doctor[];
  initialFilters: Filters;
}

const DATE_RANGE_OPTIONS = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "custom", label: "Custom" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "PENDING", label: "Pending" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "COMPLETED", label: "Completed" },
  { value: "NO_SHOW", label: "No Show" },
];

const LIMIT_OPTIONS = [10, 25, 50];

export function AppointmentsClient({
  initialAppointments,
  initialTotal,
  initialPages,
  initialPage,
  initialLimit,
  doctors,
  initialFilters,
}: AppointmentsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [appointments, setAppointments] = useState(initialAppointments);
  const [total, setTotal] = useState(initialTotal);
  const [pages, setPages] = useState(initialPages);
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const [dateRange, setDateRange] = useState(initialFilters.dateRange || "today");
  const [startDate, setStartDate] = useState(initialFilters.startDate ?? "");
  const [endDate, setEndDate] = useState(initialFilters.endDate ?? "");
  const [doctorId, setDoctorId] = useState(initialFilters.doctorId ?? "");
  const [status, setStatus] = useState(initialFilters.status ?? "");
  const [search, setSearch] = useState(initialFilters.search ?? "");
  const [searchInput, setSearchInput] = useState(initialFilters.search ?? "");

  const [detailId, setDetailId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);


  const fetchAppointments = useCallback(
    async (overrides: Partial<Filters> = {}) => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        const dr = overrides.dateRange ?? dateRange;
        const p = overrides.page ?? page;
        const l = overrides.limit ?? limit;
        const doc = overrides.doctorId ?? doctorId;
        const st = overrides.status ?? status;
        const q = overrides.search ?? search;
        const sd = overrides.startDate ?? startDate;
        const ed = overrides.endDate ?? endDate;

        params.set("dateRange", dr);
        params.set("page", p.toString());
        params.set("limit", l.toString());
        if (doc) params.set("doctorId", doc);
        if (st) params.set("status", st);
        if (q) params.set("search", q);
        if (dr === "custom" && sd) params.set("startDate", sd);
        if (dr === "custom" && ed) params.set("endDate", ed);

        const res = await fetch(`/api/appointments?${params.toString()}`);
        const data = await res.json();
        setAppointments(data.appointments);
        setTotal(data.total);
        setPages(data.pages);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [dateRange, page, limit, doctorId, status, search, startDate, endDate]
  );

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
      fetchAppointments({ search: searchInput, page: 1 });
    }, 400);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  function handleFilterChange(key: string, value: string) {
    setPage(1);
    if (key === "dateRange") setDateRange(value);
    if (key === "doctorId") setDoctorId(value);
    if (key === "status") setStatus(value);
    if (key === "startDate") setStartDate(value);
    if (key === "endDate") setEndDate(value);

    const overrides: Partial<Filters> = { page: 1, [key]: value };
    if (key === "dateRange") overrides.dateRange = value;
    fetchAppointments(overrides);
  }

  function handlePageChange(newPage: number) {
    setPage(newPage);
    fetchAppointments({ page: newPage });
  }

  function handleLimitChange(newLimit: number) {
    setLimit(newLimit);
    setPage(1);
    fetchAppointments({ limit: newLimit, page: 1 });
  }

  async function quickConfirm(id: string) {
    try {
      await fetch(`/api/appointments/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "CONFIRMED" }),
      });
      toast.success("Appointment confirmed!");
      fetchAppointments();
    } catch {
      toast.error("Failed to confirm");
    }
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Appointments</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {total} appointment{total !== 1 ? "s" : ""} found
          </p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Appointment
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5 space-y-3">
        {/* Date Range Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {DATE_RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleFilterChange("dateRange", opt.value)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-sm font-medium transition-colors min-h-[36px]",
                dateRange === opt.value
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Custom Date Range */}
        {dateRange === "custom" && (
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500">From</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => handleFilterChange("startDate", e.target.value)}
                className="px-3 py-1.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500">To</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => handleFilterChange("endDate", e.target.value)}
                className="px-3 py-1.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* Filters Row */}
        <div className="flex flex-wrap gap-3">
          <select
            value={doctorId}
            onChange={(e) => handleFilterChange("doctorId", e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700 min-w-[140px]"
          >
            <option value="">All Doctors</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700 min-w-[140px]"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <div className="flex-1 min-w-[200px] relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search patient name or phone..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6">
          <AppointmentTable
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            appointments={appointments as any}
            onView={setDetailId}
            onConfirm={quickConfirm}
            onCancel={setCancelId}
            loading={loading}
          />
        </div>

        {/* Pagination */}
        {total > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Rows per page:</span>
              {LIMIT_OPTIONS.map((l) => (
                <button
                  key={l}
                  onClick={() => handleLimitChange(l)}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-sm transition-colors min-h-[32px]",
                    limit === l
                      ? "bg-blue-600 text-white font-medium"
                      : "text-gray-600 hover:bg-gray-200"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 text-sm">
              <span className="text-gray-500 mr-2">
                {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
              </span>
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page <= 1}
                className="p-1.5 rounded-lg hover:bg-gray-200 disabled:opacity-40 transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
              >
                ‹
              </button>
              {[...Array(Math.min(pages, 7))].map((_, i) => {
                const p = i + 1;
                return (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={cn(
                      "w-8 h-8 rounded-lg text-sm transition-colors",
                      page === p
                        ? "bg-blue-600 text-white font-semibold"
                        : "text-gray-600 hover:bg-gray-200"
                    )}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page >= pages}
                className="p-1.5 rounded-lg hover:bg-gray-200 disabled:opacity-40 transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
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
        className="sm:hidden fixed bottom-6 right-6 z-30 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center text-2xl"
        aria-label="New Appointment"
      >
        +
      </button>

      {/* Panels & Modals */}
      <CreateAppointmentModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSuccess={() => {
          toast.success("Appointment created! Reminder will be sent automatically.");
          fetchAppointments();
        }}
      />

      <AppointmentDetailPanel
        appointmentId={detailId}
        onClose={() => setDetailId(null)}
        onStatusChange={() => {
          toast.success("Status updated!");
          fetchAppointments();
        }}
      />

      <CancelModal
        appointmentId={cancelId}
        onClose={() => setCancelId(null)}
        onSuccess={() => {
          toast.success("Appointment cancelled.");
          fetchAppointments();
        }}
      />

    </div>
  );
}
