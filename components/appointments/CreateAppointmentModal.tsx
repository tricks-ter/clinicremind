"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getTimeSlots, cn } from "@/lib/utils";

const schema = z
  .object({
    patientMode: z.enum(["existing", "new"]),
    patientId: z.string().optional(),
    patientName: z.string().optional(),
    patientPhone: z.string().optional(),
    patientEmail: z.string().optional(),
    doctorId: z.string().min(1, "Doctor is required"),
    clinicId: z.string().min(1, "Clinic is required"),
    date: z.string().min(1, "Date is required"),
    time: z.string().min(1, "Time is required"),
    duration: z.number().min(15),
    treatment: z.string().min(1, "Treatment is required"),
    notes: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.patientMode === "existing" && !data.patientId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a patient",
        path: ["patientId"],
      });
    }
    if (data.patientMode === "new") {
      if (!data.patientName) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Name is required",
          path: ["patientName"],
        });
      }
      if (!data.patientPhone) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Phone is required",
          path: ["patientPhone"],
        });
      }
    }
  });

type FormData = z.infer<typeof schema>;

interface Doctor {
  id: string;
  name: string;
  specialty?: string | null;
  clinicId: string;
  clinic: { id: string; name: string };
}

interface Patient {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
}

interface CreateAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const DURATION_OPTIONS = [15, 30, 45, 60];
const today = new Date().toISOString().split("T")[0];

export function CreateAppointmentModal({
  open,
  onClose,
  onSuccess,
}: CreateAppointmentModalProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patientSearch, setPatientSearch] = useState("");
  const [patientResults, setPatientResults] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const timeSlots = getTimeSlots();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      patientMode: "existing",
      duration: 30,
      date: today,
      time: "9:00 AM",
    },
  });

  const patientMode = watch("patientMode");
  const selectedDoctorId = watch("doctorId");
  const duration = watch("duration");

  const clinicId =
    doctors.find((d) => d.id === selectedDoctorId)?.clinicId ?? "";

  useEffect(() => {
    if (open) {
      fetch("/api/doctors")
        .then((r) => r.json())
        .then(setDoctors)
        .catch(console.error);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (patientSearch.length < 2) {
      setPatientResults([]);
      return;
    }
    setSearchLoading(true);
    const timer = setTimeout(() => {
      fetch(`/api/patients?q=${encodeURIComponent(patientSearch)}`)
        .then((r) => r.json())
        .then((data) => {
          setPatientResults(data);
          setShowDropdown(true);
        })
        .catch(console.error)
        .finally(() => setSearchLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [patientSearch]);

  function selectPatient(p: Patient) {
    setSelectedPatient(p);
    setValue("patientId", p.id);
    setPatientSearch(p.name);
    setShowDropdown(false);
  }

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    try {
      const body =
        data.patientMode === "existing"
          ? {
              patientId: data.patientId,
              doctorId: data.doctorId,
              clinicId: clinicId || data.clinicId,
              date: data.date,
              time: data.time,
              duration: data.duration,
              treatment: data.treatment,
              notes: data.notes,
            }
          : {
              newPatient: {
                name: data.patientName,
                phone: data.patientPhone,
                email: data.patientEmail || undefined,
              },
              doctorId: data.doctorId,
              clinicId: clinicId || data.clinicId,
              date: data.date,
              time: data.time,
              duration: data.duration,
              treatment: data.treatment,
              notes: data.notes,
            };

      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Failed to create appointment");

      reset();
      setPatientSearch("");
      setSelectedPatient(null);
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
    setSelectedPatient(null);
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">New Appointment</h2>
          <button
            onClick={handleClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex-1 overflow-y-auto px-6 py-4 space-y-5"
        >
          {/* Patient Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">👤 Patient</h3>
              <div className="flex rounded-lg border border-gray-200 overflow-hidden text-xs">
                <button
                  type="button"
                  onClick={() => setValue("patientMode", "existing")}
                  className={cn(
                    "px-3 py-1.5 transition-colors min-h-[36px]",
                    patientMode === "existing"
                      ? "bg-blue-600 text-white font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  Existing
                </button>
                <button
                  type="button"
                  onClick={() => setValue("patientMode", "new")}
                  className={cn(
                    "px-3 py-1.5 transition-colors min-h-[36px]",
                    patientMode === "new"
                      ? "bg-blue-600 text-white font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  New Patient
                </button>
              </div>
            </div>

            {patientMode === "existing" ? (
              <div ref={searchRef} className="relative">
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  value={patientSearch}
                  onChange={(e) => {
                    setPatientSearch(e.target.value);
                    if (selectedPatient) {
                      setSelectedPatient(null);
                      setValue("patientId", "");
                    }
                  }}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {searchLoading && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                {showDropdown && patientResults.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                    {patientResults.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => selectPatient(p)}
                        className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-50 last:border-0"
                      >
                        <p className="text-sm font-medium text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.phone}</p>
                      </button>
                    ))}
                  </div>
                )}
                {errors.patientId && (
                  <p className="text-xs text-red-500 mt-1">{errors.patientId.message}</p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <input
                    {...register("patientName")}
                    placeholder="Full Name *"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.patientName && (
                    <p className="text-xs text-red-500 mt-1">{errors.patientName.message}</p>
                  )}
                </div>
                <div>
                  <input
                    {...register("patientPhone")}
                    placeholder="+880 1XXX-XXXXXX *"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.patientPhone && (
                    <p className="text-xs text-red-500 mt-1">{errors.patientPhone.message}</p>
                  )}
                </div>
                <div>
                  <input
                    {...register("patientEmail")}
                    type="email"
                    placeholder="Email (optional)"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Appointment Details */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">📋 Appointment Details</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Doctor *</label>
                <select
                  {...register("doctorId")}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Select doctor...</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                      {d.specialty ? ` — ${d.specialty}` : ""}
                    </option>
                  ))}
                </select>
                {errors.doctorId && (
                  <p className="text-xs text-red-500 mt-1">{errors.doctorId.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Date *</label>
                  <input
                    {...register("date")}
                    type="date"
                    min={today}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.date && (
                    <p className="text-xs text-red-500 mt-1">{errors.date.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Time *</label>
                  <select
                    {...register("time")}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.time && (
                    <p className="text-xs text-red-500 mt-1">{errors.time.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-2 block">Duration</label>
                <div className="flex gap-2">
                  {DURATION_OPTIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setValue("duration", d)}
                      className={cn(
                        "flex-1 py-2 text-sm rounded-xl border transition-colors min-h-[40px] font-medium",
                        duration === d
                          ? "bg-blue-600 text-white border-blue-600"
                          : "border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600"
                      )}
                    >
                      {d}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Treatment Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">🦷 Treatment</h3>
            <div className="space-y-3">
              <div>
                <input
                  {...register("treatment")}
                  placeholder="Root Canal, Cleaning, etc. *"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.treatment && (
                  <p className="text-xs text-red-500 mt-1">{errors.treatment.message}</p>
                )}
              </div>
              <textarea
                {...register("notes")}
                placeholder="Additional notes (optional)"
                rows={3}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors min-h-[48px]"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={submitting}
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-60 min-h-[48px] flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating...
              </>
            ) : (
              "Create Appointment"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
