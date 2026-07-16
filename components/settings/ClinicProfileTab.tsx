"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Save, Building2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ClinicProfile {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  timezone: string;
  website?: string | null;
  logoUrl?: string | null;
}

const DAYS_OF_WEEK = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

const HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const h = String(i).padStart(2, "0");
  return `${h}:00`;
});

const TIMEZONES = [
  { value: "Asia/Dhaka", label: "Asia/Dhaka (UTC+6)" },
  { value: "Asia/Kolkata", label: "Asia/Kolkata (UTC+5:30)" },
  { value: "UTC", label: "UTC" },
  { value: "America/New_York", label: "America/New_York (UTC-5)" },
  { value: "Europe/London", label: "Europe/London (UTC+0)" },
  { value: "Asia/Dubai", label: "Asia/Dubai (UTC+4)" },
  { value: "Asia/Singapore", label: "Asia/Singapore (UTC+8)" },
];

const DEFAULT_HOURS: Record<
  string,
  { open: string; close: string; closed: boolean }
> = {
  Saturday: { open: "09:00", close: "20:00", closed: false },
  Sunday: { open: "10:00", close: "18:00", closed: false },
  Monday: { open: "09:00", close: "17:00", closed: false },
  Tuesday: { open: "09:00", close: "17:00", closed: false },
  Wednesday: { open: "09:00", close: "17:00", closed: false },
  Thursday: { open: "09:00", close: "17:00", closed: false },
  Friday: { open: "09:00", close: "17:00", closed: true },
};

export function ClinicProfileTab({ userEmail }: { userEmail?: string | null }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    ownerName: "",
    phone: "",
    address: "",
    timezone: "Asia/Dhaka",
    website: "",
    logoUrl: "",
  });
  const [workingHours, setWorkingHours] = useState(DEFAULT_HOURS);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    fetchClinic();
  }, []);

  async function fetchClinic() {
    try {
      const res = await fetch("/api/settings/clinic");
      if (res.ok) {
        const data: ClinicProfile = await res.json();
        setForm({
          name: data.name ?? "",
          ownerName: "",
          phone: data.phone ?? "",
          address: data.address ?? "",
          timezone: data.timezone ?? "Asia/Dhaka",
          website: data.website ?? "",
          logoUrl: data.logoUrl ?? "",
        });
      }
    } catch {
      toast.error("Failed to load clinic profile");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!form.name.trim()) {
      toast.error("Clinic name is required");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/settings/clinic", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success("Clinic profile saved!");
    } catch {
      toast.error("Failed to save clinic profile");
    } finally {
      setSaving(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm((f) => ({ ...f, logoUrl: ev.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm((f) => ({ ...f, logoUrl: ev.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 max-w-2xl">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-1.5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Basic Info */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-4 h-4 text-teal-600" />
            <p className="font-semibold text-gray-800">Basic Information</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Label className="text-sm text-gray-600 mb-1.5 block">
                Clinic Name <span className="text-red-500">*</span>
              </Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Smile Dental Clinic"
                className="min-h-[44px]"
              />
            </div>

            <div>
              <Label className="text-sm text-gray-600 mb-1.5 block">
                Owner / Manager Name
              </Label>
              <Input
                value={form.ownerName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, ownerName: e.target.value }))
                }
                placeholder="Dr. Ahmed Khan"
                className="min-h-[44px]"
              />
            </div>

            <div>
              <Label className="text-sm text-gray-600 mb-1.5 block">
                Email (read-only)
              </Label>
              <Input
                value={userEmail ?? "—"}
                disabled
                className="bg-gray-50 text-gray-500 min-h-[44px]"
              />
            </div>

            <div>
              <Label className="text-sm text-gray-600 mb-1.5 block">
                Phone Number
              </Label>
              <Input
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                placeholder="+880 1700-000000"
                className="min-h-[44px]"
              />
            </div>

            <div>
              <Label className="text-sm text-gray-600 mb-1.5 block">
                Website (optional)
              </Label>
              <Input
                value={form.website}
                onChange={(e) =>
                  setForm((f) => ({ ...f, website: e.target.value }))
                }
                placeholder="https://clinic.com"
                className="min-h-[44px]"
              />
            </div>

            <div className="sm:col-span-2">
              <Label className="text-sm text-gray-600 mb-1.5 block">
                Full Address
              </Label>
              <Textarea
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
                placeholder="123 Main Street, Dhaka 1200, Bangladesh"
                rows={3}
                className="resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Working Hours */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <p className="font-semibold text-gray-800 mb-4">Working Hours</p>
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide pb-2 border-b">
              <span>Day</span>
              <span>Open</span>
              <span>Close</span>
              <span>Closed</span>
            </div>
            {DAYS_OF_WEEK.map((day) => {
              const hours = workingHours[day];
              return (
                <div
                  key={day}
                  className={`grid grid-cols-4 gap-2 items-center ${
                    hours.closed ? "opacity-50" : ""
                  }`}
                >
                  <span className="text-sm font-medium text-gray-700">
                    {day.slice(0, 3)}
                  </span>
                  <Select
                    value={hours.open}
                    disabled={hours.closed}
                    onValueChange={(v) =>
                      setWorkingHours((wh) => ({
                        ...wh,
                        [day]: { ...wh[day], open: v },
                      }))
                    }
                  >
                    <SelectTrigger className="h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {HOUR_OPTIONS.map((h) => (
                        <SelectItem key={h} value={h} className="text-xs">
                          {h}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={hours.close}
                    disabled={hours.closed}
                    onValueChange={(v) =>
                      setWorkingHours((wh) => ({
                        ...wh,
                        [day]: { ...wh[day], close: v },
                      }))
                    }
                  >
                    <SelectTrigger className="h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {HOUR_OPTIONS.map((h) => (
                        <SelectItem key={h} value={h} className="text-xs">
                          {h}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex justify-center">
                    <Checkbox
                      checked={hours.closed}
                      onCheckedChange={(v) =>
                        setWorkingHours((wh) => ({
                          ...wh,
                          [day]: { ...wh[day], closed: !!v },
                        }))
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Logo Upload */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <p className="font-semibold text-gray-800 mb-4">Clinic Logo</p>
          <div className="flex flex-col sm:flex-row items-start gap-5">
            {/* Preview */}
            {form.logoUrl ? (
              <div className="w-24 h-24 rounded-xl border border-gray-200 overflow-hidden bg-gray-50 flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.logoUrl}
                  alt="Clinic logo"
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-10 h-10 text-teal-300" />
              </div>
            )}

            {/* Upload area */}
            <label
              className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 cursor-pointer transition-colors ${
                dragOver
                  ? "border-teal-500 bg-teal-50"
                  : "border-gray-200 hover:border-teal-400 hover:bg-teal-50/50"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              <Upload className="w-8 h-8 text-gray-300 mb-2" />
              <p className="text-sm text-gray-500 text-center">
                Drag & drop or{" "}
                <span className="text-teal-600 font-medium">browse</span>
              </p>
              <p className="text-xs text-gray-400 mt-1">
                PNG, JPG, SVG up to 2MB
              </p>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Timezone */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <p className="font-semibold text-gray-800 mb-4">Timezone</p>
          <Select
            value={form.timezone}
            onValueChange={(v) => setForm((f) => ({ ...f, timezone: v }))}
          >
            <SelectTrigger className="w-full sm:w-80 min-h-[44px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TIMEZONES.map((tz) => (
                <SelectItem key={tz.value} value={tz.value}>
                  {tz.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Button
        onClick={handleSave}
        disabled={saving}
        className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]"
      >
        <Save className="w-4 h-4" />
        {saving ? "Saving..." : "Save Profile"}
      </Button>
    </div>
  );
}
