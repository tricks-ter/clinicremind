import Link from "next/link";
import { CalendarDays, Calendar, List } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from "date-fns";

export const dynamic = "force-dynamic";

async function getAppointmentsForMonth(userId: string) {
  const member = await prisma.clinicMember.findFirst({ where: { userId } });
  if (!member) return [];
  const now = new Date();
  return prisma.appointment.findMany({
    where: {
      clinicId: member.clinicId,
      deletedAt: null,
      scheduledAt: {
        gte: startOfMonth(now),
        lte: endOfMonth(now),
      },
    },
    include: { patient: true },
    orderBy: { scheduledAt: "asc" },
  });
}

const STATUS_COLORS: Record<string, string> = {
  CONFIRMED: "bg-green-500",
  PENDING: "bg-yellow-500",
  CANCELLED: "bg-red-400",
  COMPLETED: "bg-gray-400",
  NO_SHOW: "bg-red-300",
  SCHEDULED: "bg-blue-500",
};

export default async function CalendarPage() {
  const session = await auth();
  const appointments = session?.user?.id
    ? await getAppointmentsForMonth(session.user.id)
    : [];

  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Group appointments by day
  const byDay: Record<string, typeof appointments> = {};
  for (const appt of appointments) {
    const key = format(new Date(appt.scheduledAt), "yyyy-MM-dd");
    if (!byDay[key]) byDay[key] = [];
    byDay[key].push(appt);
  }

  // Get leading blank days (week starts on Sunday for display)
  const startDow = getDay(monthStart); // 0=Sun
  const blanks = Array.from({ length: startDow });

  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Calendar</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {format(now, "MMMM yyyy")} &nbsp;·&nbsp; ক্যালেন্ডার দেখুন
          </p>
        </div>
        <Link href="/dashboard/appointments">
          <Button variant="outline" className="gap-2 min-h-[44px]">
            <List className="w-4 h-4" />
            List View
          </Button>
        </Link>
      </div>

      <Card className="border-0 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b">
            {DAY_NAMES.map((d) => (
              <div
                key={d}
                className="py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7">
            {blanks.map((_, i) => (
              <div key={`blank-${i}`} className="min-h-[80px] sm:min-h-[100px] border-b border-r border-gray-50 bg-gray-50/50" />
            ))}
            {days.map((day) => {
              const key = format(day, "yyyy-MM-dd");
              const dayAppts = byDay[key] ?? [];
              const isToday = format(day, "yyyy-MM-dd") === format(now, "yyyy-MM-dd");
              const isWeekend = getDay(day) === 0 || getDay(day) === 6;

              return (
                <div
                  key={key}
                  className={`min-h-[80px] sm:min-h-[100px] border-b border-r border-gray-100 p-1.5 sm:p-2 ${
                    isWeekend ? "bg-gray-50/30" : ""
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium mb-1 ${
                      isToday
                        ? "bg-teal-600 text-white"
                        : "text-gray-700"
                    }`}
                  >
                    {format(day, "d")}
                  </div>
                  <div className="space-y-0.5">
                    {dayAppts.slice(0, 3).map((appt) => (
                      <Link
                        key={appt.id}
                        href={`/dashboard/appointments`}
                        className="block"
                      >
                        <div
                          className={`text-xs px-1.5 py-0.5 rounded text-white truncate ${
                            STATUS_COLORS[appt.status] ?? "bg-teal-500"
                          }`}
                          title={`${appt.patient.firstName} ${appt.patient.lastName} — ${format(new Date(appt.scheduledAt), "HH:mm")}`}
                        >
                          <span className="hidden sm:inline">
                            {format(new Date(appt.scheduledAt), "HH:mm")}{" "}
                          </span>
                          {appt.patient.firstName}
                        </div>
                      </Link>
                    ))}
                    {dayAppts.length > 3 && (
                      <p className="text-xs text-gray-400 pl-1">
                        +{dayAppts.length - 3} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs text-gray-500">
        {[
          { label: "Confirmed", color: "bg-green-500" },
          { label: "Pending", color: "bg-yellow-500" },
          { label: "Cancelled", color: "bg-red-400" },
          { label: "Completed", color: "bg-gray-400" },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <span className={`w-3 h-3 rounded-sm ${s.color}`} />
            {s.label}
          </div>
        ))}
      </div>

      {appointments.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Calendar className="w-10 h-10 text-teal-200 mb-2" />
          <p className="text-sm text-gray-500">
            No appointments this month
          </p>
          <Link href="/dashboard/appointments" className="mt-3">
            <Button
              size="sm"
              className="bg-teal-600 hover:bg-teal-700 text-white min-h-[40px]"
            >
              <CalendarDays className="w-4 h-4 mr-2" />
              View All Appointments
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
