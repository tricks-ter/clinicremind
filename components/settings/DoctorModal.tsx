"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { X, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface DoctorFormData {
  id?: string;
  name: string;
  specialization?: string | null;
  phone?: string | null;
  email?: string | null;
  colorCode: string;
  isActive?: boolean;
}

const SPECIALIZATIONS = [
  "Dental Surgeon",
  "Orthodontist",
  "Dermatologist",
  "Pediatrician",
  "General Physician",
  "Physiotherapist",
  "ENT Specialist",
  "Ophthalmologist",
  "Cardiologist",
  "Gynecologist",
  "Other",
];

const COLOR_PRESETS = [
  "#0D9488",
  "#0EA5E9",
  "#8B5CF6",
  "#F59E0B",
  "#EF4444",
  "#10B981",
  "#F97316",
  "#EC4899",
];

interface Props {
  doctor?: DoctorFormData | null;
  open: boolean;
  onClose: () => void;
  onSave: (doctor: DoctorFormData) => void;
}

export function DoctorModal({ doctor, open, onClose, onSave }: Props) {
  const [form, setForm] = useState<DoctorFormData>({
    name: "",
    specialization: "",
    phone: "",
    email: "",
    colorCode: "#0D9488",
    isActive: true,
  });
  const [customSpec, setCustomSpec] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (doctor) {
      setForm(doctor);
      if (
        doctor.specialization &&
        !SPECIALIZATIONS.slice(0, -1).includes(doctor.specialization)
      ) {
        setCustomSpec(doctor.specialization);
      }
    } else {
      setForm({
        name: "",
        specialization: "",
        phone: "",
        email: "",
        colorCode: "#0D9488",
        isActive: true,
      });
      setCustomSpec("");
    }
  }, [doctor, open]);

  async function handleSave() {
    if (!form.name.trim()) {
      toast.error("Doctor name is required");
      return;
    }

    setSaving(true);
    try {
      const specialization =
        form.specialization === "Other"
          ? customSpec
          : form.specialization ?? "";

      const payload = { ...form, specialization } as DoctorFormData;

      let res: Response;
      if (form.id) {
        res = await fetch(`/api/doctors/${form.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/doctors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Failed to save");
      }

      const saved = await res.json();
      onSave(saved);
      toast.success(form.id ? "Doctor updated!" : "Doctor added!");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save doctor");
    } finally {
      setSaving(false);
    }
  }

  const isEdit = !!form.id;
  const showCustomSpec = form.specialization === "Other";

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md w-full">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-semibold text-gray-800">
              {isEdit ? "Edit Doctor" : "Add New Doctor"}
            </DialogTitle>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Name */}
          <div>
            <Label className="text-sm text-gray-600 mb-1.5 block">
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Dr. Full Name"
              className="min-h-[44px]"
            />
          </div>

          {/* Specialization */}
          <div>
            <Label className="text-sm text-gray-600 mb-1.5 block">
              Specialization
            </Label>
            <Select
              value={form.specialization ?? ""}
              onValueChange={(v) =>
                setForm((f) => ({ ...f, specialization: v }))
              }
            >
              <SelectTrigger className="min-h-[44px]">
                <SelectValue placeholder="Select specialization..." />
              </SelectTrigger>
              <SelectContent>
                {SPECIALIZATIONS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {showCustomSpec && (
              <Input
                className="mt-2 min-h-[44px]"
                placeholder="Enter specialization..."
                value={customSpec}
                onChange={(e) => setCustomSpec(e.target.value)}
              />
            )}
          </div>

          {/* Phone */}
          <div>
            <Label className="text-sm text-gray-600 mb-1.5 block">
              Phone Number
            </Label>
            <Input
              value={form.phone ?? ""}
              onChange={(e) =>
                setForm((f) => ({ ...f, phone: e.target.value }))
              }
              placeholder="+880 1700-000000"
              className="min-h-[44px]"
            />
          </div>

          {/* Email */}
          <div>
            <Label className="text-sm text-gray-600 mb-1.5 block">
              Email (optional)
            </Label>
            <Input
              type="email"
              value={form.email ?? ""}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
              placeholder="doctor@clinic.com"
              className="min-h-[44px]"
            />
          </div>

          {/* Color Code */}
          <div>
            <Label className="text-sm text-gray-600 mb-2 block">
              Calendar Color
            </Label>
            <div className="flex flex-wrap gap-2 items-center">
              {COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, colorCode: color }))}
                  className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                    form.colorCode === color
                      ? "border-gray-800 scale-110"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Color ${color}`}
                />
              ))}
              <input
                type="color"
                value={form.colorCode}
                onChange={(e) =>
                  setForm((f) => ({ ...f, colorCode: e.target.value }))
                }
                className="w-8 h-8 rounded-full cursor-pointer border border-gray-200"
                title="Custom color"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end mt-4 pt-4 border-t">
          <Button
            variant="outline"
            onClick={onClose}
            className="min-h-[44px]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : isEdit ? "Update Doctor" : "Add Doctor"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
