import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your ClinicRemind account.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left panel — branding */}
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-primary-600 to-primary-800 p-12 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <CalendarCheck className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">ClinicRemind</span>
        </div>

        <div>
          <blockquote className="mb-6 text-2xl font-medium leading-relaxed text-white/90">
            &ldquo;ClinicRemind has transformed how we communicate with
            patients. Our no-show rate dropped from 28% to just 9% in the first
            month.&rdquo;
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-semibold text-white">
              DR
            </div>
            <div>
              <div className="text-sm font-semibold text-white">
                Dr. Sarah Roberts
              </div>
              <div className="text-sm text-white/70">
                Family Medicine, Greenfield Clinic
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { value: "60%", label: "Fewer no-shows" },
            { value: "2min", label: "Setup time" },
            { value: "24/7", label: "Automated" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white/10 p-4">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="mt-1 text-xs text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        {/* Mobile logo */}
        <div className="mb-8 flex items-center gap-2 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600">
            <CalendarCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-foreground">
            ClinicRemind
          </span>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="mb-2 text-2xl font-bold text-foreground">
              Welcome back
            </h1>
            <p className="text-muted-foreground">
              Sign in to your clinic dashboard
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-5" action="#" method="POST">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="doctor@clinic.com"
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-foreground"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-input accent-primary-600"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground">
                Remember me for 30 days
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Sign in
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-primary-600 hover:text-primary-700"
            >
              Create one free
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
