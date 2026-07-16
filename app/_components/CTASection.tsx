"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Rocket, ArrowRight } from "lucide-react";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    router.push(`/register?email=${encodeURIComponent(email)}`);
  };

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-700 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
          <Rocket className="w-4 h-4" />
          সীমিত সময়ের অফার — আজই শুরু করুন
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
          আজই আপনার ক্লিনিকের{" "}
          <span className="text-emerald-300">নো-শো কমান</span>
        </h2>
        <p className="text-teal-100 text-lg mb-10 max-w-xl mx-auto">
          ৭ দিনের ফ্রি ট্রায়াল। কোনো ক্রেডিট কার্ড লাগবে না।
          মাত্র ১৫ মিনিটে সেটআপ।
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="আপনার ইমেইল লিখুন..."
            required
            className="flex-1 px-5 py-4 rounded-xl text-gray-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 text-sm font-medium shadow-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-white text-teal-700 hover:bg-teal-50 active:scale-[0.97] font-bold px-6 py-4 rounded-xl transition-all shadow-lg disabled:opacity-70 whitespace-nowrap text-sm"
          >
            {loading ? (
              "লোড হচ্ছে..."
            ) : (
              <>
                ফ্রি ট্রায়াল শুরু করুন
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-teal-200/80 text-xs mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>ক্রেডিট কার্ড লাগবে না</span>
          <span className="text-teal-400">•</span>
          <span>যেকোনো সময় বাতিল</span>
          <span className="text-teal-400">•</span>
          <span>বাংলাদেশে তৈরি 🇧🇩</span>
        </p>
      </div>
    </section>
  );
}
