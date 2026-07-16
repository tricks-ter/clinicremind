"use client";

import { cn, getStatusColor } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function StatusBadge({ status, className, size = "md" }: StatusBadgeProps) {
  const { bg, text, border, label, icon } = getStatusColor(status);

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-xs px-2.5 py-1",
    lg: "text-sm px-3 py-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium",
        bg,
        text,
        border,
        sizeClasses[size],
        status === "CANCELLED" && "line-through",
        className
      )}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </span>
  );
}
