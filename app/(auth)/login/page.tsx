import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your ClinicRemind account.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left panel — branding */}
      <div className="clinic-gradient hidden w-1/2 flex-col justify-between p-10 lg:flex">
        <div className="flex items-center gap-2 text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
            <CalendarCheck className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold">ClinicRemind</span>
        </div>
        <blockquote className="text-white">
          <p className="text-xl font-medium leading-relaxed">
            &ldquo;ClinicRemind cut our no-show rate by 70% in the first month.
            It&apos;s become an essential part of our practice.&rdquo;
          </p>
          <footer className="mt-4 text-sm text-white/80">
            Dr. Sarah Johnson, Family Practice
          </footer>
        </blockquote>
      </div>

      {/* Right panel — form */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <CalendarCheck className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">ClinicRemind</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Welcome back
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in to your clinic dashboard
            </p>
          </div>

          <LoginForm />

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-primary hover:text-primary/80 hover:underline"
            >
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
