"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "WhatsApp মেসেজ পাঠাতে কি খরচ আছে?",
    a: "প্রতি মেসেজ মাত্র ৳২-৫। আপনার বর্তমান ফোন কল বিলের চেয়ে অনেক কম! এবং রোগী WhatsApp-এ রিপ্লাই দিলে আপনার রিসেপশনিস্টকে কল করতে হবে না।",
  },
  {
    q: "সেটআপ কত সময় লাগবে?",
    a: "মাত্র ১৫ মিনিট! আমরা ভিডিও কলে সাহায্য করব। ক্লিনিক রেজিস্ট্রেশন → ডাক্তার যোগ → WhatsApp কানেক্ট → প্রথম রিমাইন্ডার পাঠান। এতটুকুই।",
  },
  {
    q: "বাংলা সাপোর্ট আছে?",
    a: "হ্যাঁ! টেমপ্লেট এবং UI উভয়ই বাংলায় পাওয়া যায়। রোগীরা বাংলায় রিমাইন্ডার পাবেন এবং বাংলায় রিপ্লাই করতে পারবেন।",
  },
  {
    q: "রিফান্ড পাব?",
    a: "হ্যাঁ, ৭ দিনের মধ্যে ফুল রিফান্ড। কোনো প্রশ্ন নেই, কোনো ঝামেলা নেই। আমরা চাই আপনি সত্যিকারের মূল্য পান।",
  },
  {
    q: "একাধিক ডাক্তার ম্যানেজ করা যাবে?",
    a: "হ্যাঁ! Professional প্ল্যানে ৩ জন ডাক্তার এবং Enterprise প্ল্যানে আনলিমিটেড ডাক্তার ম্যানেজ করতে পারবেন। প্রতিটি ডাক্তারের জন্য আলাদা শিডিউল এবং রিমাইন্ডার সেটআপ করা যাবে।",
  },
  {
    q: "ইন্টারনেট ছাড়া কাজ করবে?",
    a: "রিমাইন্ডার পাঠাতে ইন্টারনেট লাগবে, তবে আমাদের সিস্টেম ২৪/৭ ক্লাউডে চলে — আপনার ফোন বা কম্পিউটার বন্ধ থাকলেও স্বয়ংক্রিয়ভাবে রিমাইন্ডার পাঠাবে।",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 sm:py-28 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-teal-100 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            সাধারণ প্রশ্ন
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            আপনার মনে যা আসছে
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-gray-50 border border-gray-200 rounded-xl px-6 data-[state=open]:bg-teal-50 data-[state=open]:border-teal-200 transition-colors"
            >
              <AccordionTrigger className="text-left font-semibold text-gray-800 hover:no-underline hover:text-teal-700 py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="text-center text-gray-400 text-sm mt-10">
          আরো প্রশ্ন আছে?{" "}
          <a
            href="mailto:hello@clinicremind.com"
            className="text-teal-600 font-medium hover:underline"
          >
            hello@clinicremind.com
          </a>{" "}
          এ ইমেইল করুন
        </p>
      </div>
    </section>
  );
}
