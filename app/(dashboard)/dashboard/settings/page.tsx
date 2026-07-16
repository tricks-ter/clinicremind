import type { Metadata } from "next";
import {
  Building2,
  Phone,
  Bell,
  Shield,
  Webhook,
  Users,
  Save,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Settings",
};

interface SettingsSection {
  id: string;
  label: string;
  icon: React.ElementType;
}

const sections: SettingsSection[] = [
  { id: "clinic", label: "Clinic profile", icon: Building2 },
  { id: "whatsapp", label: "WhatsApp", icon: Phone },
  { id: "reminders", label: "Reminders", icon: Bell },
  { id: "team", label: "Team members", icon: Users },
  { id: "webhooks", label: "Webhooks", icon: Webhook },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your clinic profile, WhatsApp integration, and preferences
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar nav */}
        <nav className="w-full flex-shrink-0 lg:w-52">
          <ul className="flex flex-row gap-1 overflow-x-auto lg:flex-col lg:overflow-x-visible">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <li key={section.id}>
                  <button
                    className={`flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      section.id === "clinic"
                        ? "bg-primary-50 text-primary-700"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {section.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Main settings content */}
        <div className="flex-1 space-y-6">
          {/* Clinic profile */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50">
                <Building2 className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Clinic profile
                </h2>
                <p className="text-sm text-muted-foreground">
                  Update your clinic&apos;s information
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2 space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Clinic name
                </label>
                <input
                  type="text"
                  defaultValue="Greenfield Medical Clinic"
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Contact email
                </label>
                <input
                  type="email"
                  defaultValue="info@greenfield.clinic"
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Phone number
                </label>
                <input
                  type="tel"
                  defaultValue="+1 (555) 123-4567"
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Address
                </label>
                <input
                  type="text"
                  defaultValue="123 Medical Drive, Health City, CA 90210"
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Timezone
                </label>
                <select className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                  <option>America/Los_Angeles (UTC-8)</option>
                  <option>America/New_York (UTC-5)</option>
                  <option>Europe/London (UTC+0)</option>
                  <option>Asia/Tokyo (UTC+9)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Language
                </label>
                <select className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>Portuguese</option>
                  <option>French</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700">
                <Save className="h-4 w-4" />
                Save changes
              </button>
            </div>
          </div>

          {/* WhatsApp integration */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-50">
                <Phone className="h-5 w-5 text-secondary-600" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  WhatsApp integration
                </h2>
                <p className="text-sm text-muted-foreground">
                  Connect your WhatsApp Business number
                </p>
              </div>
            </div>

            {/* Connected status */}
            <div className="mb-5 flex items-center gap-3 rounded-lg bg-secondary-50 px-4 py-3">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-secondary-600" />
              <div>
                <div className="text-sm font-medium text-secondary-700">
                  WhatsApp Business connected
                </div>
                <div className="text-xs text-secondary-600/70">
                  +1 (555) 123-4567 · Last synced 5 minutes ago
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  WhatsApp Business number
                </label>
                <input
                  type="tel"
                  defaultValue="+1 (555) 123-4567"
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  API token
                </label>
                <input
                  type="password"
                  defaultValue="••••••••••••••••••••••"
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700">
                <Save className="h-4 w-4" />
                Save integration
              </button>
            </div>
          </div>

          {/* Reminder settings */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
                <Bell className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Reminder settings
                </h2>
                <p className="text-sm text-muted-foreground">
                  Configure when reminders are sent
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  label: "First reminder",
                  description: "Sent before the appointment",
                  value: "48",
                  unit: "hours",
                  enabled: true,
                },
                {
                  label: "Second reminder",
                  description: "Sent before the appointment",
                  value: "24",
                  unit: "hours",
                  enabled: true,
                },
                {
                  label: "Final reminder",
                  description: "Sent before the appointment",
                  value: "2",
                  unit: "hours",
                  enabled: true,
                },
                {
                  label: "Follow-up message",
                  description: "Sent after the appointment",
                  value: "24",
                  unit: "hours after",
                  enabled: false,
                },
              ].map((reminder) => (
                <div
                  key={reminder.label}
                  className="flex items-center gap-4 rounded-lg border border-border p-4"
                >
                  <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground">
                        {reminder.label}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {reminder.description}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        defaultValue={reminder.value}
                        min="1"
                        max="168"
                        className="w-16 rounded-lg border border-input bg-background px-2.5 py-1.5 text-center text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      />
                      <span className="text-sm text-muted-foreground">
                        {reminder.unit}
                      </span>
                    </div>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      defaultChecked={reminder.enabled}
                      className="peer sr-only"
                    />
                    <div className="peer h-5 w-9 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:bg-primary-600 peer-checked:after:translate-x-4 peer-focus:ring-2 peer-focus:ring-primary-500/20" />
                  </label>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700">
                <Save className="h-4 w-4" />
                Save reminder settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
