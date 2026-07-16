import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ClinicRemind",
    template: "%s | ClinicRemind",
  },
  description:
    "WhatsApp-based appointment reminder system for medical clinics. Reduce no-shows and keep your patients informed with automated reminders.",
  keywords: ["clinic", "appointment", "reminder", "WhatsApp", "healthcare", "medical"],
  authors: [{ name: "ClinicRemind" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "ClinicRemind",
    description:
      "WhatsApp-based appointment reminder system for medical clinics.",
    siteName: "ClinicRemind",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D9488",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
