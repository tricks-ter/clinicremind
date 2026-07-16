import { auth } from "@/lib/auth";
import { Settings, User, Bell, Shield } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default async function SettingsPage() {
  const session = await auth();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Settings</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Manage your account and clinic preferences
        </p>
      </div>

      {/* Profile */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-teal-600" />
            <CardTitle className="text-base text-gray-700">Profile</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Your account information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: "Full Name", value: session?.user?.name ?? "—" },
            { label: "Email", value: session?.user?.email ?? "—" },
            { label: "Clinic Name", value: session?.user?.clinicName ?? "—" },
            {
              label: "Role",
              value: session?.user?.role ?? "CLINIC_ADMIN",
              badge: true,
            },
          ].map((field) => (
            <div key={field.label}>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-500">{field.label}</span>
                {field.badge ? (
                  <Badge className="bg-teal-100 text-teal-700 text-xs">
                    {field.value}
                  </Badge>
                ) : (
                  <span className="text-sm font-medium text-gray-800">
                    {field.value}
                  </span>
                )}
              </div>
              <Separator />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-teal-600" />
            <CardTitle className="text-base text-gray-700">
              Notifications
            </CardTitle>
          </div>
          <CardDescription className="text-xs">
            Configure reminder preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Settings className="w-10 h-10 text-teal-200 mb-2" />
            <p className="text-sm text-gray-500">
              Notification settings coming soon
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-teal-600" />
            <CardTitle className="text-base text-gray-700">Security</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Password and account security
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Shield className="w-10 h-10 text-teal-200 mb-2" />
            <p className="text-sm text-gray-500">
              Security settings coming soon
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
