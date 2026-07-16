import { auth } from "@/lib/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Users,
  Bell,
  TrendingUp,
  Clock,
  CheckCircle2,
  UserRound,
} from "lucide-react";

const stats = [
  {
    label: "Today's Appointments",
    value: "12",
    change: "+3 from yesterday",
    icon: Calendar,
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    label: "Total Patients",
    value: "248",
    change: "+12 this month",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Reminders Sent",
    value: "189",
    change: "This week",
    icon: Bell,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    label: "Show Rate",
    value: "94%",
    change: "+2% improvement",
    icon: TrendingUp,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

const upcomingAppointments = [
  {
    id: 1,
    patient: "Fatima Begum",
    doctor: "Dr. Karim",
    time: "9:00 AM",
    status: "confirmed",
  },
  {
    id: 2,
    patient: "Abdul Haque",
    doctor: "Dr. Sultana",
    time: "9:30 AM",
    status: "pending",
  },
  {
    id: 3,
    patient: "Rahima Khatun",
    doctor: "Dr. Karim",
    time: "10:00 AM",
    status: "confirmed",
  },
  {
    id: 4,
    patient: "Mohammad Ali",
    doctor: "Dr. Chowdhury",
    time: "10:30 AM",
    status: "confirmed",
  },
  {
    id: 5,
    patient: "Nasrin Akter",
    doctor: "Dr. Sultana",
    time: "11:00 AM",
    status: "pending",
  },
];

export default async function DashboardPage() {
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
          Good morning, {firstName}! 👋
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          {session?.user?.clinicName ?? "Your Clinic"} •{" "}
          {new Date().toLocaleDateString("en-BD", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 truncate">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">
                      {stat.value}
                    </p>
                    <p className="text-xs text-emerald-600 mt-1 truncate">
                      {stat.change}
                    </p>
                  </div>
                  <div className={`${stat.bg} p-2 rounded-lg ml-2 flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Upcoming Appointments */}
        <Card className="lg:col-span-2 border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold text-gray-800">
                Today&apos;s Appointments
              </CardTitle>
              <Badge
                variant="secondary"
                className="bg-teal-100 text-teal-700 text-xs"
              >
                {upcomingAppointments.length} scheduled
              </Badge>
            </div>
            <CardDescription className="text-xs">
              Upcoming patient appointments for today
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {upcomingAppointments.map((appt) => (
                <div
                  key={appt.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-teal-50 transition-colors group"
                >
                  <div className="w-9 h-9 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {appt.patient}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {appt.doctor}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {appt.time}
                    </div>
                    <Badge
                      className={`text-xs px-1.5 py-0 ${
                        appt.status === "confirmed"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {appt.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats / Recent Activity */}
        <div className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-bold text-gray-800">
                Reminder Status
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              {[
                { label: "Delivered", value: 156, color: "bg-teal-500", pct: 83 },
                { label: "Pending", value: 28, color: "bg-yellow-400", pct: 15 },
                { label: "Failed", value: 5, color: "bg-red-400", pct: 2 },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="font-semibold text-gray-800">
                      {item.value}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-bold text-gray-800">
                Active Doctors
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-2">
              {[
                { name: "Dr. Karim Uddin", specialty: "General", appointments: 5 },
                { name: "Dr. Sultana", specialty: "Gynecology", appointments: 4 },
                { name: "Dr. Chowdhury", specialty: "Cardiology", appointments: 3 },
              ].map((doc) => (
                <div
                  key={doc.name}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50"
                >
                  <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserRound className="w-3.5 h-3.5 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">
                      {doc.name}
                    </p>
                    <p className="text-xs text-gray-400">{doc.specialty}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-teal-600 font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    {doc.appointments}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
