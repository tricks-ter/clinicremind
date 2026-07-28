import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ClinicRemind",
  description: "Privacy Policy for ClinicRemind",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-teal-600 text-sm font-medium hover:underline">
            ← Back to ClinicRemind
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">Privacy Policy</h1>
          <p className="text-gray-500 mt-2">Last updated: July 28, 2026</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Information We Collect</h2>
            <p className="mb-3">We collect the following information when you use ClinicRemind:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Account information:</strong> name, email address, phone number, clinic name.</li>
              <li><strong>Patient data:</strong> names, phone numbers, appointment details you enter for your clinic.</li>
              <li><strong>Usage data:</strong> logs of actions performed within the app (appointments created, reminders sent).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide and improve the ClinicRemind service.</li>
              <li>To send automated appointment reminders to your patients via WhatsApp.</li>
              <li>To authenticate your account and maintain session security.</li>
              <li>To send service-related communications (account updates, downtime notices).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Data Storage and Security</h2>
            <p>
              All data is stored in encrypted PostgreSQL databases hosted on secure cloud infrastructure.
              Patient data is isolated per clinic — one clinic cannot access another&apos;s data.
              We use industry-standard TLS encryption for all data in transit.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. WhatsApp Messaging</h2>
            <p>
              Patient phone numbers are used solely to send appointment reminders on your behalf.
              We do not use patient contact information for any other purpose.
              Patients can opt out of reminders by replying STOP to any message.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Data Sharing</h2>
            <p>
              We do not sell, rent, or share your clinic&apos;s data or patient data with third parties,
              except as required to deliver the service (e.g., Twilio for WhatsApp delivery) or as required
              by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Data Retention</h2>
            <p>
              Your data is retained for as long as your account is active. Upon account deletion,
              all clinic and patient data is permanently removed within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Your Rights</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You may request a copy of your data at any time.</li>
              <li>You may request deletion of your account and all associated data.</li>
              <li>You may correct inaccurate information via the Settings page.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Cookies</h2>
            <p>
              ClinicRemind uses session cookies for authentication only. We do not use tracking or
              advertising cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Contact</h2>
            <p>
              For privacy inquiries, contact us at{" "}
              <a href="mailto:privacy@clinicremind.com" className="text-teal-600 hover:underline">
                privacy@clinicremind.com
              </a>
              .
            </p>
          </section>

        </div>

        <div className="mt-8 text-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors"
          >
            Back to Registration
          </Link>
        </div>
      </div>
    </div>
  );
}
