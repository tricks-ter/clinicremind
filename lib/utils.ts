import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { AppointmentStatus } from "@/types";

/** Merge Tailwind CSS classes without conflicts */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a date to a human-readable string */
export function formatDate(
  date: Date | string,
  options: Intl.DateTimeFormatOptions = {
    month: "long",
    day: "numeric",
    year: "numeric",
  }
): string {
  return new Intl.DateTimeFormat("en-US", options).format(new Date(date));
}

/** Format a date to short display (e.g. "Jul 16, 2026") */
export function formatDateShort(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

/** Format a date to time string (e.g. "9:00 AM") */
export function formatTime(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
}

/** Format both date and time */
export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
}

/** Format a relative time (e.g. "2 hours ago", "in 3 days") */
export function formatRelativeTime(date: Date | string): string {
  const target = new Date(date);
  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  const diffSec = Math.round(diffMs / 1000);
  const diffMin = Math.round(diffSec / 60);
  const diffHour = Math.round(diffMin / 60);
  const diffDay = Math.round(diffHour / 24);

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  if (Math.abs(diffDay) >= 1) return rtf.format(diffDay, "day");
  if (Math.abs(diffHour) >= 1) return rtf.format(diffHour, "hour");
  if (Math.abs(diffMin) >= 1) return rtf.format(diffMin, "minute");
  return rtf.format(diffSec, "second");
}

/** Generate initials from a full name */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

/** Truncate a string to a maximum length */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength - 1)}…`;
}

/** Format a Bangladesh phone number for display */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("880") && cleaned.length === 13) {
    return `+880 ${cleaned.slice(3, 7)}-${cleaned.slice(7)}`;
  }
  if (cleaned.length === 11 && cleaned.startsWith("0")) {
    return `+880 ${cleaned.slice(1, 5)}-${cleaned.slice(5)}`;
  }
  return phone;
}

/** Alias for backward compat */
export const formatPhone = formatPhoneNumber;

/** Build a WhatsApp link from a phone number */
export function formatWhatsAppLink(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  const withCountry = cleaned.startsWith("880")
    ? cleaned
    : cleaned.startsWith("0")
      ? `880${cleaned.slice(1)}`
      : `880${cleaned}`;
  return `https://wa.me/${withCountry}`;
}

/** Format BDT currency */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("bn-BD", {
    style: "currency",
    currency: "BDT",
    minimumFractionDigits: 0,
  }).format(amount);
}

/** Get Tailwind color classes for an appointment status */
export function getStatusColor(status: string): {
  bg: string;
  text: string;
  border?: string;
  label: string;
  icon: string;
} {
  switch (status as AppointmentStatus) {
    case "CONFIRMED":
      return { bg: "bg-green-100", text: "text-green-800", label: "Confirmed", icon: "✓" };
    case "PENDING":
      return { bg: "bg-yellow-100", text: "text-yellow-800", label: "Pending", icon: "⏳" };
    case "CANCELLED":
      return { bg: "bg-red-100", text: "text-red-800", label: "Cancelled", icon: "✗" };
    case "COMPLETED":
      return { bg: "bg-blue-100", text: "text-blue-800", label: "Completed", icon: "✅" };
    case "NO_SHOW":
      return {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border border-red-300",
        label: "No Response",
        icon: "⚠",
      };
    default:
      return { bg: "bg-gray-100", text: "text-gray-700", label: status, icon: "" };
  }
}

/** Generate 15-minute time slots from 9 AM to 8 PM */
export function getTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 9; hour <= 20; hour++) {
    for (let min = 0; min < 60; min += 15) {
      if (hour === 20 && min > 0) break;
      const h12 = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      const ampm = hour >= 12 ? "PM" : "AM";
      const minStr = min.toString().padStart(2, "0");
      slots.push(`${h12}:${minStr} ${ampm}`);
    }
  }
  return slots;
}

/** Convert a date string + time string (e.g. "9:00 AM") to a Date */
export function timeStringToDate(dateStr: string, timeStr: string): Date {
  const [time, ampm] = timeStr.split(" ");
  const [hourStr, minStr] = time.split(":");
  let hour = parseInt(hourStr);
  const min = parseInt(minStr);
  if (ampm === "PM" && hour !== 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;
  const date = new Date(dateStr);
  date.setHours(hour, min, 0, 0);
  return date;
}

/** Slugify a string */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Get the start of today */
export function todayStart(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Get the end of today */
export function todayEnd(): Date {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d;
}
