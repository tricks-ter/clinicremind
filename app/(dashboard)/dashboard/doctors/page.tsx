import Link from "next/link";
import { UserRound, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getDoctors(userId: string) {
  const member = await prisma.clinicMember.findFirst({ where: { userId } });
  if (!member) return [];
  return prisma.doctor.findMany({
    where: { clinicId: member.clinicId, isActive: true },
    orderBy: { name: "asc" },
  });
}

export default async function DoctorsPage() {
  const session = await auth();
  const doctors = session?.user?.id
    ? await getDoctors(session.user.id)
    : [];

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Doctors</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Manage your clinic&apos;s medical staff &nbsp;·&nbsp; চিকিৎসকদের ব্যবস্থাপনা
          </p>
        </div>
        <Link href="/dashboard/settings?tab=doctors">
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]">
            <Settings className="w-4 h-4" />
            Manage Doctors
          </Button>
        </Link>
      </div>

      {doctors.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="py-16">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-4">
                <UserRound className="w-10 h-10 text-teal-300" />
              </div>
              <p className="text-gray-700 font-semibold text-base mb-1">
                No doctors added yet
              </p>
              <p className="text-sm text-gray-400 mb-6 max-w-xs">
                কোনো ডাক্তার যোগ করা হয়নি। Settings থেকে ডাক্তার যোগ করুন।
              </p>
              <Link href="/dashboard/settings?tab=doctors">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]">
                  <Settings className="w-4 h-4" />
                  Go to Settings → Doctors
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0"
                    style={{ backgroundColor: doctor.colorCode }}
                  >
                    {doctor.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 truncate">
                      {doctor.name}
                    </p>
                    {doctor.specialization && (
                      <p className="text-sm text-gray-500 truncate">
                        {doctor.specialization}
                      </p>
                    )}
                    {doctor.phone && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        {doctor.phone}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-xs text-gray-500">Active</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
