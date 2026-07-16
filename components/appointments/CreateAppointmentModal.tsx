"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { getTimeSlots, cn } from "@/lib/utils";
import type { Patient } from "@prisma/client";

const schema = z
  .object({
    patientMode: z.enum(["existing", "new"]),
    patientId: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    doctorName: z.string().min(1, "Doctor name is required"),
    date: z.string().min(1, "Date is required"),
    time: z.string().min(1, "Time is required"),
    durationMin: z.number().min(15),
    title: z.string().min(1, "Treatment is required"),
    notes: z.string().optional(),
  })
  .superRefine((d, ctx) => {
    if (d.patientMode === "existing" && !d.patientId) {
      ctx.addIssue({ code: "custom", message: "Select a patient", path: ["patientId"] });
    }
    if (d.patientMode === "new") {
      if (!d.firstName) ctx.addIssue({ code: "custom", message: "Required", path: ["firstName"] });
      if (!d.lastName) ctx.addIssue({ code: "custom", message: "Required", path: ["lastName"] });
      if (!d.phone) ctx.addIssue({ code: "custom", message: "Required", path: ["phone"] });
    }
  });

type FormData = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const today = new Date().toISOString().split("T")[0];
const DURATIONS = [15, 30, 45, 60];

export function CreateAppointmentModal({ open, onClose, onSuccess }: Props) {
  const [patientSearch, setPatientSearch] = useState("");
  const [patientResults, setPatientResults] = useState<Patient[]>([]);
  const [patientDropdown, setPatientDropdown] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const timeSlots = getTimeSlots();

  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } =
    useForm<FormData>({
      resolver: zodResolver(schema),
      defaultValues: { patientMode: "existing", durationMin: 30, date: today, time: "9:00 AM" },
    });

  const patientMode = watch("patientMode");
  const duration = watch("durationMin");

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setPatientDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (patientSearch.length < 2) { setPatientResults([]); return; }
    setSearchLoading(true);
    const t = setTimeout(() => {
      fetch(`/api/patients?q=${encodeURIComponent(patientSearch)}`)
        .then(r => r.json())
        .then((d: Patient[]) => { setPatientResults(d); setPatientDropdown(true); })
        .catch(console.error)
        .finally(() => setSearchLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [patientSearch]);

  function selectPatient(p: Patient) {
    setValue("patientId", p.id);
    setPatientSearch(`${p.firstName} ${p.lastName}`);
    setPatientDropdown(false);
  }

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    try {
      const body = data.patientMode === "existing"
        ? { patientId: data.patientId, doctorName: data.doctorName, date: data.date, time: data.time, durationMin: data.durationMin, title: data.title, notes: data.notes }
        : { newPatient: { firstName: data.firstName, lastName: data.lastName, phone: data.phone, email: data.email || undefined }, doctorName: data.doctorName, date: data.date, time: data.time, durationMin: data.durationMin, title: data.title, notes: data.notes };

      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Failed");
      reset();
      setPatientSearch("");
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    reset();
    setPatientSearch("");
    setPatientDropdown(false);
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full sm:max-w-lg bg-background rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[95vh] flex flex-col border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-bold">New Appointment</h2>
          <button
            onClick={handleClose}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {/* Patient */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">👤 Patient</h3>
              <div className="flex rounded-lg border border-border overflow-hidden text-xs">
                {(["existing", "new"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setValue("patientMode", m)}
                    className={cn(
                      "px-3 py-1.5 transition-colors min-h-[36px] capitalize",
                      patientMode === m
                        ? "bg-primary text-primary-foreground font-medium"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {m === "existing" ? "Existing" : "New Patient"}
                  </button>
                ))}
              </div>
            </div>

            {patientMode === "existing" ? (
              <div ref={searchRef} className="relative">
                <input
                  type="text"
                  value={patientSearch}
                  onChange={e => {
                    setPatientSearch(e.target.value);
                    setValue("patientId", "");
                  }}
                  placeholder="Search by name or phone..."
                  className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {searchLoading && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                )}
                {patientDropdown && patientResults.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-background border border-border rounded-xl shadow-lg overflow-hidden">
                    {patientResults.map(p => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => selectPatient(p)}
                        className="w-full px-4 py-3 text-left hover:bg-muted transition-colors border-b border-border/50 last:border-0"
                      >
                        <p className="text-sm font-medium">{p.firstName} {p.lastName}</p>
                        <p className="text-xs text-muted-foreground">{p.phone}</p>
                      </button>
                    ))}
                  </div>
                )}
                {errors.patientId && (
                  <p className="text-xs text-destructive mt-1">{errors.patientId.message}</p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input {...register("firstName")} placeholder="First Name *"
                      className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
                    {errors.firstName && <p className="text-xs text-destructive mt-1">{errors.firstName.message}</p>}
                  </div>
                  <div>
                    <input {...register("lastName")} placeholder="Last Name *"
                      className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
                    {errors.lastName && <p className="text-xs text-destructive mt-1">{errors.lastName.message}</p>}
                  </div>
                </div>
                <div>
                  <input {...register("phone")} placeholder="+880 1XXX-XXXXXX *"
                    className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
                  {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
                </div>
                <input {...register("email")} type="email" placeholder="Email (optional)"
                  className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
            )}
          </div>

          {/* Appointment Details */}
          <div>
            <h3 className="text-sm font-semibold mb-3">📋 Appointment Details</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Doctor *</label>
                <input
                  {...register("doctorName")}
                  placeholder="Dr. Name"
                  className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.doctorName && <p className="text-xs text-destructive mt-1">{errors.doctorName.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Date *</label>
                  <input
                    {...register("date")}
                    type="date"
                    min={today}
                    className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.date && <p className="text-xs text-destructive mt-1">{errors.date.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Time *</label>
                  <select
                    {...register("time")}
                    className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Duration</label>
                <div className="flex gap-2">
                  {DURATIONS.map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setValue("durationMin", d)}
                      className={cn(
                        "flex-1 py-2 text-sm rounded-xl border transition-colors min-h-[40px] font-medium",
                        duration === d
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-input text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      )}
                    >
                      {d}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Treatment */}
          <div>
            <h3 className="text-sm font-semibold mb-3">🦷 Treatment</h3>
            <div className="space-y-3">
              <div>
                <input
                  {...register("title")}
                  placeholder="Root Canal, Cleaning, etc. *"
                  className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.title && <p className="text-xs text-destructive mt-1">{errors.title.message}</p>}
              </div>
              <textarea
                {...register("notes")}
                placeholder="Additional notes (optional)"
                rows={3}
                className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border flex gap-3">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 px-4 py-3 border border-input text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-colors min-h-[48px]"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={submitting}
            className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60 min-h-[48px] flex items-center justify-center gap-2"
          >
            {submitting ? (
              <><div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> Creating...</>
            ) : "Create Appointment"}
          </button>
        </div>
      </div>
    </div>
  );
}
