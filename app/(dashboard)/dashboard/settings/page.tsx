import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { Clock, MessageSquare, Users, Building2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReminderScheduleTab } from "@/components/settings/ReminderScheduleTab";
import { MessageTemplatesTab } from "@/components/settings/MessageTemplatesTab";
import { DoctorsTab } from "@/components/settings/DoctorsTab";
import { ClinicProfileTab } from "@/components/settings/ClinicProfileTab";

export const metadata: Metadata = { title: "Settings — ClinicRemind" };
export const dynamic = "force-dynamic";

const VALID_TABS = ["reminders", "templates", "doctors", "clinic"] as const;
type TabValue = (typeof VALID_TABS)[number];

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await auth();
  const sp = await searchParams;
  const defaultTab: TabValue = VALID_TABS.includes(sp.tab as TabValue)
    ? (sp.tab as TabValue)
    : "reminders";

  return (
    <div className="max-w-4xl">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-800">Settings</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Manage reminders, templates, doctors, and clinic profile
          &nbsp;·&nbsp;
          <span className="text-gray-400">
            ক্লিনিকের সেটিংস পরিচালনা করুন
          </span>
        </p>
      </div>

      <Tabs defaultValue={defaultTab}>
        <TabsList className="mb-2 flex-wrap h-auto gap-1 p-1">
          <TabsTrigger
            value="reminders"
            className="flex items-center gap-1.5 min-h-[40px]"
          >
            <Clock className="w-4 h-4" />
            <span className="hidden sm:inline">Reminder Schedule</span>
            <span className="sm:hidden">Reminders</span>
          </TabsTrigger>
          <TabsTrigger
            value="templates"
            className="flex items-center gap-1.5 min-h-[40px]"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Message Templates</span>
            <span className="sm:hidden">Templates</span>
          </TabsTrigger>
          <TabsTrigger
            value="doctors"
            className="flex items-center gap-1.5 min-h-[40px]"
          >
            <Users className="w-4 h-4" />
            Doctors
          </TabsTrigger>
          <TabsTrigger
            value="clinic"
            className="flex items-center gap-1.5 min-h-[40px]"
          >
            <Building2 className="w-4 h-4" />
            <span className="hidden sm:inline">Clinic Profile</span>
            <span className="sm:hidden">Clinic</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="reminders">
          <ReminderScheduleTab />
        </TabsContent>

        <TabsContent value="templates">
          <MessageTemplatesTab />
        </TabsContent>

        <TabsContent value="doctors">
          <DoctorsTab />
        </TabsContent>

        <TabsContent value="clinic">
          <ClinicProfileTab userEmail={session?.user?.email} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
