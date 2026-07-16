"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Star, Zap, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "starter",
    name: "Starter",
    icon: Zap,
    monthlyPrice: 1500,
    annualPrice: 1200,
    description: "ছোট ক্লিনিকের জন্য পারফেক্ট",
    features: [
      "৫০ অ্যাপয়েন্টমেন্ট/মাস",
      "১ ডাক্তার",
      "বেসিক রিমাইন্ডার",
      "ড্যাশবোর্ড",
      "ইমেইল সাপোর্ট",
    ],
    cta: "শুরু করুন",
    href: "/register",
    popular: false,
    color: "border-gray-200",
    btnClass: "bg-teal-600 hover:bg-teal-700 text-white",
  },
  {
    id: "professional",
    name: "Professional",
    icon: Star,
    monthlyPrice: 3000,
    annualPrice: 2400,
    description: "বেশিরভাগ ক্লিনিকের পছন্দ",
    features: [
      "২০০ অ্যাপয়েন্টমেন্ট/মাস",
      "৩ ডাক্তার",
      "মাল্টিপল রিমাইন্ডার",
      "ওয়েটলিস্ট ফিচার",
      "অ্যানালিটিক্স",
      "প্রায়োরিটি সাপোর্ট",
    ],
    cta: "শুরু করুন",
    href: "/register",
    popular: true,
    color: "border-teal-500 ring-2 ring-teal-500",
    btnClass: "bg-teal-600 hover:bg-teal-700 text-white",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    monthlyPrice: null,
    annualPrice: null,
    description: "বড় হাসপাতাল ও চেইন ক্লিনিকের জন্য",
    features: [
      "আনলিমিটেড অ্যাপয়েন্টমেন্ট",
      "আনলিমিটেড ডাক্তার",
      "মাল্টি-লোকেশন",
      "কাস্টম ইন্টিগ্রেশন",
      "ডেডিকেটেড সাপোর্ট",
      "SLA গ্যারান্টি",
    ],
    cta: "যোগাযোগ করুন",
    href: "mailto:hello@clinicremind.com",
    popular: false,
    color: "border-gray-200",
    btnClass: "bg-gray-900 hover:bg-gray-800 text-white",
  },
];

export function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="py-20 sm:py-28 bg-gray-50" id="pricing">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-teal-100 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            মূল্য পরিকল্পনা
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            সহজ মূল্য,{" "}
            <span className="text-teal-600">বিশাল মূল্য</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            ৭ দিনের ফ্রি ট্রায়াল। ক্রেডিট কার্ড লাগবে না।
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                !annual ? "text-gray-900" : "text-gray-400"
              )}
            >
              মাসিক
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={cn(
                "relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2",
                annual ? "bg-teal-600" : "bg-gray-300"
              )}
              aria-label="Toggle annual billing"
            >
              <span
                className={cn(
                  "inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform",
                  annual ? "translate-x-8" : "translate-x-1"
                )}
              />
            </button>
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                annual ? "text-gray-900" : "text-gray-400"
              )}
            >
              বার্ষিক{" "}
              <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                ২০% ছাড়
              </span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={cn(
                  "relative bg-white rounded-2xl border-2 p-8 shadow-sm hover:shadow-lg transition-shadow",
                  plan.color
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-teal-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      ⭐ সবচেয়ে জনপ্রিয়
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      plan.popular ? "bg-teal-100" : "bg-gray-100"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-5 h-5",
                        plan.popular ? "text-teal-600" : "text-gray-600"
                      )}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-500">{plan.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  {price !== null ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-gray-900">
                        ৳{price.toLocaleString("bn-BD")}
                      </span>
                      <span className="text-gray-500 text-sm">/মাস</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline">
                      <span className="text-3xl font-extrabold text-gray-900">
                        কাস্টম মূল্য
                      </span>
                    </div>
                  )}
                  {annual && price !== null && (
                    <p className="text-xs text-emerald-600 font-medium mt-1">
                      বার্ষিক ৳{((plan.monthlyPrice! - price) * 12).toLocaleString("bn-BD")} সাশ্রয়
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={cn(
                    "block w-full text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]",
                    plan.btnClass
                  )}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          সব প্ল্যানে ৭ দিনের ফ্রি ট্রায়াল • যেকোনো সময় বাতিল • ক্রেডিট কার্ড লাগবে না
        </p>
      </div>
    </section>
  );
}
