import Link from "next/link";
import {
  CalendarCheck,
  MessageCircle,
  ShieldCheck,
  Clock,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "WhatsApp Reminders",
    description:
      "Send automated appointment reminders directly to patients via WhatsApp. Reach them where they already are.",
  },
  {
    icon: CalendarCheck,
    title: "Smart Scheduling",
    description:
      "Manage appointments efficiently with an intuitive calendar. View daily, weekly, and monthly schedules at a glance.",
  },
  {
    icon: ShieldCheck,
    title: "HIPAA-Conscious",
    description:
      "Built with patient privacy in mind. Messages use configurable templates that keep sensitive info safe.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description:
      "Schedule reminders 24 hours, 2 hours, or any custom interval before the appointment automatically.",
  },
];

const benefits = [
  "Reduce no-show rates by up to 80%",
  "Save staff time on manual phone calls",
  "Patients confirm or cancel with a single reply",
  "Multi-language message templates",
  "Detailed delivery and confirmation reports",
  "Seamless integration with existing workflows",
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <CalendarCheck className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-brand-text">
              ClinicRemind
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a
              href="#features"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#benefits"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Benefits
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="clinic-gradient-subtle py-20 md:py-32">
          <div className="container text-center">
            <div className="mx-auto max-w-3xl">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <MessageCircle className="h-3 w-3" />
                WhatsApp-powered reminders
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-text md:text-6xl">
                Fewer no-shows.{" "}
                <span className="text-primary">Happier patients.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
                ClinicRemind automatically sends WhatsApp appointment reminders
                to your patients, so your team spends less time on the phone and
                more time on care.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/register"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md transition-colors hover:bg-primary/90"
                >
                  Start free trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex h-11 items-center rounded-md border border-input bg-background px-6 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Sign in to dashboard
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="container">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-brand-text md:text-4xl">
                Everything your clinic needs
              </h2>
              <p className="mt-4 text-muted-foreground">
                Purpose-built tools to automate patient communication and reduce
                no-shows.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-semibold text-foreground">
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

        {/* Benefits Section */}
        <section id="benefits" className="clinic-gradient-subtle py-20">
          <div className="container">
            <div className="mx-auto max-w-2xl">
              <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-brand-text md:text-4xl">
                  Why clinics love ClinicRemind
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Real results for real healthcare practices.
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <Link
                  href="/register"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-md transition-colors hover:bg-primary/90"
                >
                  Get started for free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <CalendarCheck className="h-3 w-3 text-primary-foreground" />
            </div>
            <span className="font-medium text-foreground">ClinicRemind</span>
          </div>
          <p>© {new Date().getFullYear()} ClinicRemind. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
