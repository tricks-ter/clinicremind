import type { Metadata } from "next";
import { getAppointments, getTodayStats } from "@/lib/actions/appointments";
import { DashboardHomeClient } from "./DashboardHomeClient";

export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [{ appointments }, stats] = await Promise.all([
    getAppointments({ dateRange: "today", limit: 50 }),
    getTodayStats(),
  ]);

  return (
    <DashboardHomeClient
      initialAppointments={JSON.parse(JSON.stringify(appointments))}
      stats={stats}
    />
  );
}
