import { getAppointments, getDoctors, type AppointmentFilters } from "@/lib/actions/appointments";
import { AppointmentsClient } from "./AppointmentsClient";

export const dynamic = "force-dynamic";

interface SearchParams {
  dateRange?: string;
  startDate?: string;
  endDate?: string;
  doctorId?: string;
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

  const filters = {
    dateRange: (sp.dateRange as "today" | "week" | "month" | "custom") || "today",
    startDate: sp.startDate,
    endDate: sp.endDate,
    doctorId: sp.doctorId,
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
    <AppointmentsClient
      initialAppointments={JSON.parse(JSON.stringify(appointments))}
      initialTotal={total}
      initialPages={pages}
      initialPage={page}
      initialLimit={limit}
      doctors={JSON.parse(JSON.stringify(doctors))}
      initialFilters={filters}
    />
  );
}
