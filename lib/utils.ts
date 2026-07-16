import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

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

export function formatWhatsAppLink(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  const withCountry = cleaned.startsWith("880")
    ? cleaned
    : cleaned.startsWith("0")
    ? `880${cleaned.slice(1)}`
    : `880${cleaned}`;
  return `https://wa.me/${withCountry}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("bn-BD", {
    style: "currency",
    currency: "BDT",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function getStatusColor(status: string): {
  bg: string;
  text: string;
  border?: string;
  label: string;
  icon: string;
} {
  switch (status) {
    case "CONFIRMED":
      return {
        bg: "bg-green-100",
        text: "text-green-800",
        label: "Confirmed",
        icon: "✓",
      };
    case "PENDING":
      return {
        bg: "bg-yellow-100",
        text: "text-yellow-800",
        label: "Pending",
        icon: "⏳",
      };
    case "CANCELLED":
      return {
        bg: "bg-red-100",
        text: "text-red-800",
        label: "Cancelled",
        icon: "✗",
      };
    case "COMPLETED":
      return {
        bg: "bg-blue-100",
        text: "text-blue-800",
        label: "Completed",
        icon: "✅",
      };
    case "NO_SHOW":
      return {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border border-red-300",
        label: "No Response",
        icon: "⚠",
      };
    default:
      return {
        bg: "bg-gray-100",
        text: "text-gray-800",
        label: status,
        icon: "",
      };
  }
}

export function getTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 9; hour <= 20; hour++) {
    for (let min = 0; min < 60; min += 15) {
      if (hour === 20 && min > 0) break;
      const h12 = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      const ampm = hour >= 12 ? "PM" : "AM";
      const minStr = min.toString().padStart(2, "0");
      const timeStr = `${h12}:${minStr} ${ampm}`;
      slots.push(timeStr);
    }
  }
  return slots;
}

export function formatTime(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "h:mm a");
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "MMM d, yyyy");
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "MMM d, yyyy h:mm a");
}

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
