import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — ClinicRemind",
  description: "Terms of Service for ClinicRemind",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-teal-600 text-sm font-medium hover:underline">
            ← Back to ClinicRemind
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">Terms of Service</h1>
          <p className="text-gray-500 mt-2">Last updated: July 28, 2026</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using ClinicRemind (&ldquo;Service&rdquo;), you agree to be bound by these Terms of
              Service. If you do not agree to these terms, please do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Description of Service</h2>
            <p>
              ClinicRemind is an appointment management and automated patient reminder system designed for
              medical clinics. The Service includes appointment scheduling, WhatsApp reminder delivery,
              patient management, and related features.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. User Accounts</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You must provide accurate and complete information when creating an account.</li>
              <li>You are responsible for maintaining the security of your account credentials.</li>
              <li>You must notify us immediately of any unauthorized use of your account.</li>
              <li>One account may be used by one clinic. Sharing credentials across multiple clinics is prohibited.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Patient Data</h2>
            <p>
              You are responsible for obtaining appropriate consent from patients before adding their contact
              information to the system and sending them reminder messages. You agree to comply with all
              applicable data protection laws in your jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. WhatsApp Messaging</h2>
            <p>
              The Service uses WhatsApp Business API to send reminders. You agree to use this feature only
              for legitimate appointment reminders and not for unsolicited marketing. Patients may opt out of
              reminders at any time by replying STOP.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Service Availability</h2>
            <p>
              We strive for 99.9% uptime but do not guarantee uninterrupted access to the Service. We are
              not liable for any losses resulting from service downtime or technical issues.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Limitation of Liability</h2>
            <p>
              ClinicRemind shall not be liable for any indirect, incidental, special, or consequential
              damages arising from the use of or inability to use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Continued use of the Service after
              changes constitutes acceptance of the new Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Contact</h2>
            <p>
              For questions about these Terms, contact us at{" "}
              <a href="mailto:support@clinicremind.com" className="text-teal-600 hover:underline">
                support@clinicremind.com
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
