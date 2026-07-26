"use client";

import { useState } from "react";
import { toast } from "sonner";

interface Props {
  appointmentId: string | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function CancelModal({ appointmentId, onClose, onSuccess }: Props) {
  const [loading, setLoading] = useState(false);

  async function handleCancel() {
    if (!appointmentId) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/appointments/${appointmentId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "CANCELLED" }),
      });
      if (!res.ok) throw new Error("Failed to cancel appointment");
      onSuccess();
      onClose();
    } catch {
      toast.error("Failed to cancel appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!appointmentId) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-background rounded-2xl shadow-2xl w-full max-w-sm p-6 border border-border">
        <h3 className="text-base font-bold mb-1">Cancel Appointment</h3>
        <p className="text-sm text-muted-foreground mb-5">
          Are you sure you want to cancel this appointment? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-input text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-colors min-h-[44px]"
          >
            Keep it
          </button>
          <button
            onClick={handleCancel}
            disabled={loading}
            className="flex-1 py-2.5 bg-destructive text-white rounded-xl text-sm font-semibold hover:bg-destructive/90 transition-colors disabled:opacity-60 min-h-[44px] flex items-center justify-center gap-2"
          >
            {loading
              ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              : "Cancel Appointment"}
          </button>
        </div>
      </div>
    </div>
  );
}
