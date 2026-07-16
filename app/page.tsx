import Link from "next/link";
import {
  CalendarCheck,
  MessageCircle,
  Bell,
  Users,
  ArrowRight,
  CheckCircle2,
  Clock,
  TrendingDown,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "WhatsApp Reminders",
    description:
      "Send automated appointment reminders directly via WhatsApp. Patients receive friendly notifications they'll actually read.",
  },
  {
    icon: CalendarCheck,
    title: "Smart Scheduling",
    description:
      "Manage all your clinic appointments in one place. View, reschedule, and track confirmations with ease.",
  },
  {
    icon: Bell,
    title: "Automated Follow-ups",
    description:
      "Configure reminder sequences — 48 hours, 24 hours, and 2 hours before each appointment automatically.",
  },
  {
    icon: Users,
    title: "Patient Management",
    description:
      "Maintain a complete patient database with contact details, appointment history, and communication logs.",
  },
];

const stats = [
  { label: "Reduction in no-shows", value: "60%", icon: TrendingDown },
  { label: "Messages delivered", value: "99.2%", icon: CheckCircle2 },
  { label: "Minutes saved per day", value: "120+", icon: Clock },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600">
              <CalendarCheck className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              ClinicRemind
            </span>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              How it works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent via-background to-background pb-24 pt-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-100/40 via-transparent to-transparent" />
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700">
            <span className="flex h-2 w-2 rounded-full bg-secondary-500" />
            WhatsApp integration ready
          </div>

          <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Never miss an{" "}
            <span className="text-primary-600">appointment</span> again
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
            ClinicRemind sends automated WhatsApp reminders to your patients,
            reducing no-shows by up to 60% and saving your staff hours every
            week.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30"
            >
              Start free trial
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-8 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Sign in to dashboard
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-primary-600">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Everything your clinic needs
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A complete appointment reminder platform built specifically for
              healthcare providers.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary-200 hover:shadow-lg hover:shadow-primary-600/5"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-accent/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Up and running in minutes
            </h2>
            <p className="text-lg text-muted-foreground">
              Three simple steps to transform your clinic communication.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Connect your clinic",
                description:
                  "Create your account, add your clinic details, and connect your WhatsApp Business number.",
              },
              {
                step: "02",
                title: "Add appointments",
                description:
                  "Import existing appointments or add them manually. ClinicRemind syncs with your schedule automatically.",
              },
              {
                step: "03",
                title: "Let it run",
                description:
                  "Reminders are sent automatically at configured intervals. Track delivery and responses in real time.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="mb-4 text-5xl font-black text-primary-100">
                  {item.step}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Ready to reduce no-shows?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join clinics already using ClinicRemind to improve patient
            attendance and streamline operations.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700"
          >
            Get started for free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-600">
              <CalendarCheck className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-foreground">ClinicRemind</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ClinicRemind. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
