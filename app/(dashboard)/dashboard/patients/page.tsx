import Link from "next/link";
import { Users, UserPlus, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getPatients(userId: string) {
  const member = await prisma.clinicMember.findFirst({ where: { userId } });
  if (!member) return [];
  return prisma.patient.findMany({
    where: { clinicId: member.clinicId, deletedAt: null },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { _count: { select: { appointments: true } } },
  });
}

export default async function PatientsPage() {
  const session = await auth();
  const patients = session?.user?.id
    ? await getPatients(session.user.id)
    : [];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Patients</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {patients.length} patient{patients.length !== 1 ? "s" : ""} &nbsp;·&nbsp; রোগীদের তালিকা
          </p>
        </div>
        <Link href="/dashboard/appointments">
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]">
            <UserPlus className="w-4 h-4" />
            New Appointment
          </Button>
        </Link>
      </div>

      {patients.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="py-16">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-4">
                <Users className="w-10 h-10 text-teal-300" />
              </div>
              <p className="text-gray-700 font-semibold text-base mb-1">
                No patients yet
              </p>
              <p className="text-sm text-gray-400 mb-6 max-w-xs">
                কোনো রোগী নেই। প্রথম অ্যাপয়েন্টমেন্ট তৈরি করলে রোগী যোগ হবে।
              </p>
              <Link href="/dashboard/appointments">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]">
                  <Calendar className="w-4 h-4" />
                  Create First Appointment
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden sm:block rounded-xl border-0 shadow-sm overflow-hidden bg-white">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50">
                <tr>
                  {["Patient", "Phone", "Appointments", "Joined"].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-50">
                {patients.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm flex-shrink-0">
                          {p.firstName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            {p.firstName} {p.lastName}
                          </p>
                          {p.email && (
                            <p className="text-xs text-gray-400">{p.email}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        {p.phone}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">
                      {p._count.appointments} visit
                      {p._count.appointments !== 1 ? "s" : ""}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-400">
                      {new Date(p.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden space-y-3">
            {patients.map((p) => (
              <Card key={p.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold flex-shrink-0">
                      {p.firstName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800">
                        {p.firstName} {p.lastName}
                      </p>
                      <p className="text-sm text-gray-500">{p.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-teal-700">
                        {p._count.appointments}
                      </p>
                      <p className="text-xs text-gray-400">visits</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
