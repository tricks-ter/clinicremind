import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";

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
    "WhatsApp-based appointment reminder system for medical clinics. Reduce no-shows, improve patient engagement, and streamline your clinic's communication.",
  keywords: [
    "clinic",
    "appointment",
    "reminder",
    "WhatsApp",
    "medical",
    "healthcare",
    "scheduling",
  ],
  authors: [{ name: "ClinicRemind" }],
  creator: "ClinicRemind",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    title: "ClinicRemind",
    description:
      "WhatsApp-based appointment reminder system for medical clinics.",
    siteName: "ClinicRemind",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClinicRemind",
    description:
      "WhatsApp-based appointment reminder system for medical clinics.",
  },
  robots: {
    index: true,
    follow: true,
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
