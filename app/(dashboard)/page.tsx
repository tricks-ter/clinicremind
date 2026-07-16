import { getAppointments, getTodayStats, getDoctors } from "@/lib/actions/appointments";
import { DashboardClient } from "./DashboardClient";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [{ appointments }, stats, doctors] = await Promise.all([
    getAppointments({ dateRange: "today", limit: 50 }),
    getTodayStats(),
    getDoctors(),
  ]);

  return (
    <DashboardClient
      initialAppointments={JSON.parse(JSON.stringify(appointments))}
      initialStats={{
        total: stats.todayTotal,
        confirmed: stats.confirmed,
        pending: stats.pending,
        cancelled: stats.cancelled,
      }}
      doctors={JSON.parse(JSON.stringify(doctors))}
    />
  );
}
