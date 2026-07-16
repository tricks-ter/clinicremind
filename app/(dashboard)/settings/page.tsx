import type { Metadata } from "next";
import {
  Building2,
  Bell,
  MessageCircle,
  Shield,
  Save,
} from "lucide-react";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Configure your clinic profile and reminder preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Settings nav */}
        <nav className="lg:col-span-1">
          <ul className="space-y-1 rounded-xl border border-border bg-card p-2 shadow-sm">
            {[
              { icon: Building2, label: "Clinic Profile", active: true },
              { icon: Bell, label: "Notifications" },
              { icon: MessageCircle, label: "WhatsApp & Messaging" },
              { icon: Shield, label: "Security" },
            ].map(({ icon: Icon, label, active }) => (
              <li key={label}>
                <button
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Main settings panel */}
        <div className="space-y-6 lg:col-span-2">
          {/* Clinic Profile */}
          <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 font-semibold text-foreground">
              <Building2 className="h-4 w-4 text-primary" />
              Clinic Profile
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Clinic Name
                </label>
                <input
                  type="text"
                  defaultValue="Sunrise Family Clinic"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Phone Number
                </label>
                <input
                  type="tel"
                  defaultValue="+55 11 3456-7890"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="block text-sm font-medium text-foreground">
                  Address
                </label>
                <input
                  type="text"
                  defaultValue="Rua das Flores, 123 — São Paulo, SP"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="block text-sm font-medium text-foreground">
                  Clinic Email
                </label>
                <input
                  type="email"
                  defaultValue="contato@sunriseclinic.com.br"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>
          </section>

          {/* Reminder Preferences */}
          <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 font-semibold text-foreground">
              <Bell className="h-4 w-4 text-primary" />
              Reminder Preferences
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    24-hour reminder
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Send a WhatsApp message 24 hours before the appointment.
                  </p>
                </div>
                <button
                  role="switch"
                  aria-checked="true"
                  className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="pointer-events-none block h-5 w-5 translate-x-5 rounded-full bg-white shadow-lg" />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    2-hour reminder
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Send a WhatsApp message 2 hours before the appointment.
                  </p>
                </div>
                <button
                  role="switch"
                  aria-checked="false"
                  className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="pointer-events-none block h-5 w-5 translate-x-0 rounded-full bg-white shadow-lg" />
                </button>
              </div>
              <div className="space-y-2 pt-2">
                <label className="block text-sm font-medium text-foreground">
                  Message Template
                </label>
                <textarea
                  rows={4}
                  defaultValue={`Hello {{patient_name}}! 👋\n\nThis is a reminder for your appointment at {{clinic_name}}.\n\n📅 Date: {{date}}\n🕐 Time: {{time}}\n\nReply YES to confirm or NO to cancel.\n\nSee you soon!`}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Available variables:{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    {"{{patient_name}}"}
                  </code>{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    {"{{clinic_name}}"}
                  </code>{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    {"{{date}}"}
                  </code>{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    {"{{time}}"}
                  </code>
                </p>
              </div>
            </div>
          </section>

          {/* Save button */}
          <div className="flex justify-end">
            <button className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/90">
              <Save className="h-4 w-4" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
