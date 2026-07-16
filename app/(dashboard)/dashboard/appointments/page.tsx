import type { Metadata } from "next";
import { getAppointments, getDoctors, type AppointmentFilters } from "@/lib/actions/appointments";
import { AppointmentsListClient } from "./AppointmentsListClient";

export const metadata: Metadata = { title: "Appointments" };
export const dynamic = "force-dynamic";

interface SearchParams {
  dateRange?: string;
  startDate?: string;
  endDate?: string;
  doctorName?: string;
  status?: string;
  search?: string;
  page?: string;
  limit?: string;
}

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const page = parseInt(sp.page ?? "1");
  const limit = parseInt(sp.limit ?? "25");

  const filters: AppointmentFilters = {
    dateRange: (sp.dateRange as AppointmentFilters["dateRange"]) || "today",
    startDate: sp.startDate,
    endDate: sp.endDate,
    doctorName: sp.doctorName,
    status: sp.status as AppointmentFilters["status"],
    search: sp.search,
    page,
    limit,
  };

  const [{ appointments, total, pages }, doctors] = await Promise.all([
    getAppointments(filters),
    getDoctors(),
  ]);

  return (
    <AppointmentsListClient
      initialAppointments={JSON.parse(JSON.stringify(appointments))}
      initialTotal={total}
      initialPages={pages}
      initialPage={page}
      initialLimit={limit}
      doctors={doctors}
      initialFilters={filters}
    />
  );
}
