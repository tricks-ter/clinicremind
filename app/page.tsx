import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  TrendingDown,
  DollarSign,
  PlusCircle,
  Smartphone,
  CheckSquare,
  Clock,
  Star,
  Quote,
  Mail,
  ArrowRight,
  ChevronRight,
  Calendar,
  BarChart3,
  Layout,
} from "lucide-react";
import { PricingSection } from "./_components/PricingSection";
import { FAQSection } from "./_components/FAQSection";
import { CTASection } from "./_components/CTASection";

export const metadata: Metadata = {
  title: "ClinicRemind — আপনার ক্লিনিকের নো-শো ৫০% কমান | WhatsApp Reminders",
  description:
    "Automated WhatsApp appointment reminders for clinics in Bangladesh. Reduce no-shows by 50%, save 2 hours daily, recover ৳45,000/month. 7-day free trial.",
  keywords: [
    "clinic appointment reminder Bangladesh",
    "WhatsApp reminder clinic",
    "no-show reduction",
    "ক্লিনিক রিমাইন্ডার",
    "appointment management",
    "healthcare Bangladesh",
    "ClinicRemind",
  ],
  openGraph: {
    title: "ClinicRemind — নো-শো ৫০% কমান | WhatsApp Appointment Reminders",
    description:
      "Automated WhatsApp reminders that patients actually respond to. 7-day free trial. Setup in 15 minutes.",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClinicRemind — Reduce clinic no-shows by 50%",
    description:
      "Automated WhatsApp reminders for Bangladesh clinics. Free trial, no credit card.",
  },
};

/* ------------------------------------------------------------------ */
/* STATIC DATA                                                          */
/* ------------------------------------------------------------------ */

const problems = [
  {
    icon: Phone,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
    title: "রিসেপশনিস্ট প্রতিদিন ৩+ ঘন্টা ফোন করেন",
    desc: "রোগীকে একের পর এক ম্যানুয়ালি কল করা — এটা ১৯৯৮-এর কাজ। আপনার রিসেপশনিস্টের সময় এর চেয়ে মূল্যবান।",
    stat: "৩+ ঘন্টা/দিন নষ্ট",
  },
  {
    icon: MessageCircle,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    title: "৩০-৪০% রোগী অ্যাপয়েন্টমেন্ট ভুলে যান",
    desc: "তারা ভুলে যায়। আপনি টাকা হারান। প্রতিদিন। একটা সাধারণ রিমাইন্ডার এই সমস্যার ৯০% সমাধান করে।",
    stat: "৩০-৪০% নো-শো রেট",
  },
  {
    icon: DollarSign,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    title: "প্রতি নো-শো = ৳১,০০০-৫,০০০ ক্ষতি",
    desc: "হিসেব করুন: ৭টি খালি স্লট × ৳৩,০০০ = ৳২১,০০০ প্রতিদিন লস। মাসে সেটা প্রায় ৳৬ লাখ।",
    stat: "৳২১,০০০+ দৈনিক লস",
  },
];

const steps = [
  {
    num: "১",
    icon: PlusCircle,
    color: "from-teal-500 to-teal-600",
    title: "অ্যাপয়েন্টমেন্ট যোগ করুন",
    desc: "১০ সেকেন্ডে নতুন অ্যাপয়েন্টমেন্ট তৈরি করুন। রোগীর নাম, নম্বর, সময় — ব্যস।",
  },
  {
    num: "২",
    icon: Smartphone,
    color: "from-emerald-500 to-emerald-600",
    title: "স্বয়ংক্রিয় WhatsApp রিমাইন্ডার",
    desc: "আমাদের সিস্টেম নির্ধারিত সময়ে স্বয়ংক্রিয়ভাবে WhatsApp রিমাইন্ডার পাঠায়।",
  },
  {
    num: "৩",
    icon: CheckSquare,
    color: "from-blue-500 to-blue-600",
    title: "রোগী কনফার্ম করেন",
    desc: "এক ট্যাপে কনফার্ম বা রিশিডিউল। ওয়েটলিস্ট রোগী স্বয়ংক্রিয়ভাবে জায়গা পায়।",
  },
  {
    num: "৪",
    icon: Clock,
    color: "from-violet-500 to-violet-600",
    title: "আপনার সময় বাঁচান",
    desc: "কম ফোন কল, বেশি রোগীর সেবা। আপনার রিসেপশনিস্ট আসল কাজে মনোযোগ দিন।",
  },
];

const screenshots = [
  {
    icon: Layout,
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
    title: "Dashboard",
    subtitle: "Today's schedule at a glance",
    desc: "একনজরে দেখুন আজকের সব অ্যাপয়েন্টমেন্ট, কনফার্মেশন স্ট্যাটাস, এবং ওয়েটলিস্ট।",
    tag: "ড্যাশবোর্ড",
    tagColor: "bg-teal-100 text-teal-700",
  },
  {
    icon: Smartphone,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    title: "WhatsApp Reminder",
    subtitle: "As your patient sees it",
    desc: "রোগীর WhatsApp-এ সুন্দর বাংলা রিমাইন্ডার। কনফার্ম বা ক্যানসেল বাটন সহ।",
    tag: "রিমাইন্ডার",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: BarChart3,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Analytics",
    subtitle: "Track your improvement",
    desc: "নো-শো রেট, কনফার্মেশন রেট, এবং রিকভার্ড রেভিনিউ ট্র্যাক করুন প্রতি সপ্তাহে।",
    tag: "অ্যানালিটিক্স",
    tagColor: "bg-blue-100 text-blue-700",
  },
];

const testimonials = [
  {
    quote:
      "নো-শো রেট ৩২% থেকে ১৪%-এ নেমে এসেছে! রিসেপশনিস্ট প্রতিদিন ২ ঘন্টা বাঁচায়। ClinicRemind আমার ক্লিনিক বদলে দিয়েছে।",
    name: "ডা. ফারহানা ইসলাম",
    title: "ডেন্টাল সার্জন",
    location: "ধানমন্ডি, ঢাকা",
    avatar: "ফ",
    avatarBg: "bg-teal-600",
    stat: "নো-শো ৫৬% কমেছে",
  },
  {
    quote:
      "মাসে ~৳৪৫,০০০ রিকভার করেছি নো-শো প্রতিরোধ থেকে। রোগীরা WhatsApp পছন্দ করে — রেসপন্স রেট ৭৮%!",
    name: "ডা. রাফিক আহমেদ",
    title: "ডার্মাটোলজিস্ট",
    location: "গুলশান, ঢাকা",
    avatar: "র",
    avatarBg: "bg-emerald-600",
    stat: "মাসে ৳৪৫,০০০ রিকভার",
  },
  {
    quote:
      "কনফার্মেশন রেট ৫৫% থেকে ৮৯%! প্রথম মাসেই ২৩টি ওয়েটলিস্ট স্লট ফিল হয়েছে। অসাধারণ রিটার্ন।",
    name: "সিটি ফিজিওথেরাপি সেন্টার",
    title: "মাল্টি-স্পেশালটি সেন্টার",
    location: "উত্তরা, ঢাকা",
    avatar: "স",
    avatarBg: "bg-violet-600",
    stat: "৮৯% কনফার্মেশন রেট",
  },
];

/* ------------------------------------------------------------------ */
/* PAGE COMPONENT                                                       */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white" style={{ scrollBehavior: "smooth" }}>
      {/* ====== HEADER ====== */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">
              ClinicRemind
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#how-it-works" className="hover:text-teal-600 transition-colors">কিভাবে কাজ করে</a>
            <a href="#pricing" className="hover:text-teal-600 transition-colors">মূল্য</a>
            <a href="#testimonials" className="hover:text-teal-600 transition-colors">রিভিউ</a>
            <a href="#faq" className="hover:text-teal-600 transition-colors">FAQ</a>
          </div>

          {/* Auth Links */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-teal-700 transition-colors px-3 py-2 rounded-lg hover:bg-teal-50"
            >
              সাইন ইন
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.97]"
            >
              ফ্রি শুরু করুন
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </nav>
      </header>

      {/* ====== HERO SECTION ====== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              {/* Trust badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                ঢাকার ৫০+ ক্লিনিক ব্যবহার করছে
              </div>

              {/* Main headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                আপনার ক্লিনিকের{" "}
                <span className="text-emerald-300 underline decoration-emerald-400/50 decoration-wavy underline-offset-4">
                  নো-শো ৫০% কমান
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-teal-100 mb-8 leading-relaxed">
                Automated WhatsApp reminders that patients{" "}
                <strong className="text-white font-bold">ACTUALLY respond to.</strong>{" "}
                কোনো ম্যানুয়াল ফোন কল নয়। কোনো ঝামেলা নয়।
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Link
                  href="/register"
                  className="flex items-center justify-center gap-2 bg-white text-teal-700 hover:bg-teal-50 font-bold px-7 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all active:scale-[0.97] text-base"
                >
                  🚀 বিনামূল্যে শুরু করুন
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="#how-it-works"
                  className="flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white hover:bg-white/20 font-semibold px-7 py-4 rounded-xl transition-all backdrop-blur-sm text-base"
                >
                  Demo দেখুন
                </a>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-teal-100">
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-300 font-bold">✅</span>
                  ৭-day free trial
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-300 font-bold">✅</span>
                  No credit card required
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-300 font-bold">✅</span>
                  Setup in 15 minutes
                </span>
              </div>
            </div>

            {/* Right: Visual mockups */}
            <div className="relative flex items-center justify-center lg:justify-end">
              {/* Phone mockup */}
              <div className="relative">
                {/* Dashboard preview */}
                <div className="hidden sm:block absolute -top-6 -left-8 w-56 bg-white rounded-2xl shadow-2xl p-4 rotate-[-6deg] hover:rotate-[-3deg] transition-transform">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-teal-600 rounded-md flex items-center justify-center">
                      <Calendar className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-gray-800">আজকের শিডিউল</span>
                  </div>
                  {[
                    { name: "করিম সাহেব", time: "১০:০০", status: "confirmed" },
                    { name: "রহিমা বেগম", time: "১১:৩০", status: "pending" },
                    { name: "শফিক আলী", time: "২:০০", status: "confirmed" },
                  ].map((appt) => (
                    <div
                      key={appt.name}
                      className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0"
                    >
                      <div>
                        <p className="text-xs font-semibold text-gray-800">{appt.name}</p>
                        <p className="text-xs text-gray-400">{appt.time}</p>
                      </div>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                          appt.status === "confirmed"
                            ? "bg-teal-100 text-teal-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {appt.status === "confirmed" ? "✓" : "⏳"}
                      </span>
                    </div>
                  ))}
                </div>

                {/* WhatsApp mockup - phone shape */}
                <div className="w-64 sm:w-72 bg-gray-900 rounded-[2.5rem] shadow-2xl p-3 border-4 border-gray-800">
                  <div className="bg-white rounded-[2rem] overflow-hidden">
                    {/* WhatsApp header */}
                    <div className="bg-teal-600 px-4 py-3 flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-white">CR</span>
                      </div>
                      <div>
                        <p className="text-white text-xs font-bold">ClinicRemind</p>
                        <p className="text-teal-100 text-xs">অনলাইন</p>
                      </div>
                    </div>
                    {/* Chat messages */}
                    <div className="bg-[#E5DDD5] p-3 space-y-2.5 min-h-[220px]">
                      <div className="bg-white rounded-lg rounded-tl-none p-2.5 max-w-[85%] shadow-sm">
                        <p className="text-xs text-gray-800 leading-relaxed">
                          🏥 <strong>ClinicRemind</strong>
                          <br />
                          আসসালামু আলাইকুম করিম সাহেব!
                          <br />
                          আপনার অ্যাপয়েন্টমেন্ট আগামীকাল —
                          <br />
                          <strong>ডা. ফারহানা — ১০:০০ AM</strong>
                          <br />
                          ধানমন্ডি ক্লিনিক
                        </p>
                        <p className="text-xs text-gray-400 text-right mt-1">৯:৩০ AM ✓✓</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 bg-teal-600 text-white text-xs font-bold py-2 rounded-full shadow-sm">
                          ✅ কনফার্ম
                        </button>
                        <button className="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-full">
                          ❌ বাতিল
                        </button>
                      </div>
                      <div className="bg-teal-600 rounded-lg rounded-tr-none p-2.5 max-w-[70%] ml-auto shadow-sm">
                        <p className="text-xs text-white">✅ কনফার্ম করলাম!</p>
                        <p className="text-xs text-teal-100 text-right mt-1">৯:৩২ AM ✓✓</p>
                      </div>
                    </div>
                  </div>
                  {/* Home bar */}
                  <div className="flex justify-center mt-2">
                    <div className="w-16 h-1 bg-gray-600 rounded-full" />
                  </div>
                </div>

                {/* Floating stat card */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-3 border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <TrendingDown className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800">নো-শো কমেছে</p>
                      <p className="text-lg font-extrabold text-emerald-600">৫০%↓</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-16 pt-12 border-t border-white/20">
            {[
              { value: "৫০+", label: "ক্লিনিক বিশ্বাস করে", sub: "ঢাকায়" },
              { value: "৫০%", label: "নো-শো কমেছে", sub: "গড়ে" },
              { value: "৳৪৫K", label: "মাসিক সাশ্রয়", sub: "প্রতি ক্লিনিক" },
            ].map((stat) => (
              <div key={stat.value} className="text-center">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">{stat.value}</p>
                <p className="text-teal-100 text-sm font-medium mt-1">{stat.label}</p>
                <p className="text-teal-200/60 text-xs">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== PROBLEM SECTION ====== */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block bg-rose-100 text-rose-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              সমস্যা চিহ্নিত করা হয়েছে
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              প্রতিদিন কি হচ্ছে?
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              বাংলাদেশের বেশিরভাগ ক্লিনিক এই সমস্যাগুলোর মধ্যে আছে। আপনিও কি?
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {problems.map((problem) => {
              const Icon = problem.icon;
              return (
                <div
                  key={problem.title}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group"
                >
                  <div
                    className={`w-14 h-14 ${problem.iconBg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-7 h-7 ${problem.iconColor}`} />
                  </div>
                  <div className="inline-block bg-rose-50 text-rose-600 text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                    {problem.stat}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3 leading-snug">
                    {problem.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{problem.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Bridge to solution */}
          <div className="text-center mt-14">
            <p className="text-gray-400 text-sm mb-4">এই সমস্যার সমাধান আছে ↓</p>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 bg-teal-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-teal-700 transition-colors shadow-md hover:shadow-lg"
            >
              সমাধান দেখুন
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ====== HOW IT WORKS SECTION ====== */}
      <section className="py-20 sm:py-28 bg-white" id="how-it-works">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block bg-teal-100 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              সহজ প্রক্রিয়া
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              কিভাবে কাজ করে?
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              মাত্র ৪টি ধাপে আপনার ক্লিনিকের নো-শো সমস্যার সমাধান।
            </p>
          </div>

          {/* Steps — horizontal on desktop, vertical on mobile */}
          <div className="relative">
            {/* Connector line (desktop only) */}
            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-teal-200 via-emerald-200 to-violet-200 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative z-10">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Step circle */}
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-lg mb-5 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    {/* Step number */}
                    <div className="text-xs font-bold text-gray-400 mb-2">
                      STEP {i + 1}
                    </div>
                    <h3 className="font-bold text-gray-900 text-base mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed max-w-48">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====== SCREENSHOTS / DEMO SECTION ====== */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block bg-teal-100 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              সফটওয়্যার প্রিভিউ
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              দেখুন কত সহজ
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              সুন্দর, সহজ ইন্টারফেস — যেকোনো ডিভাইসে কাজ করে।
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {screenshots.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all group hover:-translate-y-1"
                >
                  {/* Placeholder screen */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-48 flex items-center justify-center border-b border-gray-100 relative overflow-hidden">
                    {/* Grid pattern */}
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                      }}
                    />
                    <div
                      className={`w-20 h-20 ${s.iconBg} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform relative z-10`}
                    >
                      <Icon className={`w-10 h-10 ${s.iconColor}`} />
                    </div>
                    {/* Browser bar */}
                    <div className="absolute top-3 left-3 right-3 bg-white rounded-lg px-3 py-1.5 flex items-center gap-2 shadow-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-red-400 rounded-full" />
                        <div className="w-2 h-2 bg-amber-400 rounded-full" />
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                      </div>
                      <div className="flex-1 bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-400">
                        app.clinicremind.com
                      </div>
                    </div>
                  </div>
                  {/* Text content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-gray-900">{s.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.tagColor}`}>
                        {s.tag}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mb-2">{s.subtitle}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA to try */}
          <div className="text-center mt-12">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-teal-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-teal-700 transition-all shadow-md hover:shadow-lg active:scale-[0.97]"
            >
              ফ্রি ট্রায়াল শুরু করুন — এখনই দেখুন
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ====== TESTIMONIALS / SOCIAL PROOF ====== */}
      <section className="py-20 sm:py-28 bg-white" id="testimonials">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block bg-teal-100 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              সত্যিকারের অভিজ্ঞতা
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              ঢাকার ৫০+ ক্লিনিক{" "}
              <span className="text-teal-600">বিশ্বাস রাখে</span>{" "}
              ClinicRemind-কে
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              তাদের কথা শুনুন যারা ইতিমধ্যে নো-শো কমিয়েছেন।
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-6 sm:p-7 hover:shadow-md transition-all hover:-translate-y-1 flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Stat badge */}
                <div className="inline-block bg-teal-100 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-4 self-start">
                  {t.stat}
                </div>

                {/* Quote */}
                <div className="relative flex-1">
                  <Quote className="w-6 h-6 text-teal-200 absolute -top-1 -left-1" />
                  <p className="text-gray-700 text-sm leading-relaxed pl-4 italic">
                    {t.quote}
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
                  <div
                    className={`w-10 h-10 ${t.avatarBg} rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md flex-shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">
                      {t.title} · {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== PRICING SECTION (Client Component) ====== */}
      <PricingSection />

      {/* ====== FAQ SECTION (Client Component) ====== */}
      <FAQSection />

      {/* ====== FINAL CTA SECTION (Client Component) ====== */}
      <CTASection />

      {/* ====== FOOTER ====== */}
      <footer className="bg-gray-900 text-gray-400 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-3 group">
                <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-extrabold text-white">ClinicRemind</span>
              </Link>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                WhatsApp-powered appointment reminders for clinics in Bangladesh.
              </p>
              <div className="space-y-2 text-sm">
                <a
                  href="mailto:hello@clinicremind.com"
                  className="flex items-center gap-2 hover:text-teal-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  hello@clinicremind.com
                </a>
                <a
                  href="https://wa.me/8801700000000"
                  className="flex items-center gap-2 hover:text-teal-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp: +880 1700-000000
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-white font-semibold mb-4">প্রোডাক্ট</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#how-it-works" className="hover:text-teal-400 transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-teal-400 transition-colors">Pricing</a></li>
                <li><Link href="/register" className="hover:text-teal-400 transition-colors">শুরু করুন</Link></li>
                <li><Link href="/login" className="hover:text-teal-400 transition-colors">সাইন ইন</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-semibold mb-4">কোম্পানি</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">About</a></li>
                <li><a href="mailto:hello@clinicremind.com" className="hover:text-teal-400 transition-colors">Contact</a></li>
                <li><a href="#testimonials" className="hover:text-teal-400 transition-colors">Reviews</a></li>
                <li><a href="#faq" className="hover:text-teal-400 transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-semibold mb-4">আইনগত</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/privacy" className="hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-teal-400 transition-colors">Terms of Service</Link></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <p>© {new Date().getFullYear()} ClinicRemind. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Made with{" "}
              <span className="text-rose-400">❤️</span>
              {" "}in Dhaka, Bangladesh 🇧🇩
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
