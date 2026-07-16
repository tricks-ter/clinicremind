import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Phone,
  Shield,
  Zap,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50">
      {/* Header */}
      <header className="border-b border-teal-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-teal-700">
              ClinicRemind
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button
                variant="ghost"
                className="text-gray-600 hover:text-teal-700"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-teal-600 hover:bg-teal-700 text-white shadow-md">
                Get Started
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <Badge className="bg-teal-100 text-teal-700 border-teal-200 mb-6">
          🚀 Trusted by 500+ clinics in Bangladesh
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Never Miss an{" "}
          <span className="text-teal-600">Appointment</span>{" "}
          Again
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
          Automate SMS reminders for your clinic. Reduce no-shows by up to 40%
          and keep your schedule full. Simple setup, powerful results.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register">
            <Button
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 h-12 shadow-lg hover:shadow-xl text-base font-semibold"
            >
              Start Free Trial
              <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </Link>
          <Link href="/login">
            <Button
              size="lg"
              variant="outline"
              className="px-8 h-12 border-teal-200 text-teal-700 hover:bg-teal-50 text-base font-semibold"
            >
              Sign In
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Bell,
              title: "Automated SMS Reminders",
              desc: "Send reminders 24 hours and 2 hours before appointments automatically.",
              color: "text-teal-600",
              bg: "bg-teal-50",
            },
            {
              icon: Zap,
              title: "Quick Setup",
              desc: "Add your clinic, doctors, and appointments in under 5 minutes.",
              color: "text-violet-600",
              bg: "bg-violet-50",
            },
            {
              icon: Shield,
              title: "Secure & Reliable",
              desc: "Patient data is encrypted and your reminders are delivered reliably.",
              color: "text-blue-600",
              bg: "bg-blue-50",
            },
            {
              icon: Phone,
              title: "Bangladesh SMS Support",
              desc: "Full support for all Bangladesh mobile operators (GP, Robi, BL, TT).",
              color: "text-emerald-600",
              bg: "bg-emerald-50",
            },
            {
              icon: Calendar,
              title: "Smart Scheduling",
              desc: "Manage multiple doctors and their appointment slots with ease.",
              color: "text-orange-600",
              bg: "bg-orange-50",
            },
            {
              icon: CheckCircle2,
              title: "Confirmation Tracking",
              desc: "Know which patients confirmed and who might not show up.",
              color: "text-pink-600",
              bg: "bg-pink-50",
            },
          ].map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-10 h-10 ${feature.bg} rounded-xl flex items-center justify-center mb-3`}
                >
                  <Icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <h3 className="font-bold text-gray-800 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 pb-20">
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to reduce no-shows?
          </h2>
          <p className="text-teal-100 mb-6 max-w-md mx-auto">
            Join hundreds of clinics already using ClinicRemind to keep their
            schedules full.
          </p>
          <Link href="/register">
            <Button
              size="lg"
              className="bg-white text-teal-700 hover:bg-teal-50 px-8 h-12 font-semibold shadow-md"
            >
              Create Free Account
              <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-teal-100 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-teal-600 rounded flex items-center justify-center">
              <Calendar className="w-3 h-3 text-white" />
            </div>
            <span>ClinicRemind © {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-teal-600 transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-teal-600 transition-colors">Privacy</Link>
            <Link href="/login" className="hover:text-teal-600 transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
