"use client";

import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { X, Eye, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Template {
  id?: string;
  templateName: string;
  reminderType: string;
  messageBody: string;
  language: "EN" | "BN";
  hasConfirmButton: boolean;
  hasCancelButton: boolean;
  hasRescheduleButton: boolean;
  hasCallButton: boolean;
  isActive: boolean;
}

const DEFAULT_BODIES: Record<string, Record<string, string>> = {
  DAY_BEFORE: {
    EN: "Dear {{patientName}}, this is a reminder that you have an appointment with {{doctorName}} at {{clinicName}} tomorrow, {{date}} at {{time}}. Reply CONFIRM to confirm or CANCEL to cancel. Address: {{address}}",
    BN: "প্রিয় {{patientName}}, আপনার {{clinicName}}-এ {{doctorName}}-এর সাথে আগামীকাল {{date}} তারিখে {{time}} সময়ে অ্যাপয়েন্টমেন্ট আছে। নিশ্চিত করতে CONFIRM বা বাতিল করতে CANCEL লিখুন।",
  },
  HOURS_BEFORE: {
    EN: "Reminder: Your appointment with {{doctorName}} at {{clinicName}} is in {{hoursCount}} hours ({{time}}). Please arrive 10 minutes early. For queries call us.",
    BN: "রিমাইন্ডার: {{clinicName}}-এ {{doctorName}}-এর সাথে আপনার অ্যাপয়েন্টমেন্ট {{hoursCount}} ঘণ্টা পরে ({{time}})। ১০ মিনিট আগে আসুন।",
  },
  FOLLOW_UP: {
    EN: "Hi {{patientName}}, we noticed you haven't confirmed your appointment with {{doctorName}} at {{clinicName}} on {{date}} at {{time}}. Please reply CONFIRM or CANCEL. Thank you!",
    BN: "হ্যালো {{patientName}}, আপনি এখনও {{date}} তারিখে {{time}} সময়ে {{doctorName}}-এর অ্যাপয়েন্টমেন্ট নিশ্চিত করেননি। CONFIRM বা CANCEL লিখুন।",
  },
};

const VARIABLES = [
  { label: "Patient Name", value: "{{patientName}}" },
  { label: "Doctor Name", value: "{{doctorName}}" },
  { label: "Date", value: "{{date}}" },
  { label: "Time", value: "{{time}}" },
  { label: "Clinic Name", value: "{{clinicName}}" },
  { label: "Address", value: "{{address}}" },
  { label: "Treatment", value: "{{treatment}}" },
  { label: "Notes", value: "{{notes}}" },
];

function renderPreview(body: string) {
  return body
    .replace(/{{patientName}}/g, "Rahela Begum")
    .replace(/{{doctorName}}/g, "Dr. Farhana Islam")
    .replace(/{{date}}/g, "Tuesday, Jan 21")
    .replace(/{{time}}/g, "10:30 AM")
    .replace(/{{clinicName}}/g, "Smile Dental")
    .replace(/{{address}}/g, "123 Main St, Dhaka")
    .replace(/{{treatment}}/g, "Dental Checkup")
    .replace(/{{notes}}/g, "Bring previous X-rays")
    .replace(/{{hoursCount}}/g, "2");
}

interface Props {
  template: Template;
  open: boolean;
  onClose: () => void;
  onSave: (updated: Template) => void;
}

export function TemplateEditModal({ template, open, onClose, onSave }: Props) {
  const [form, setForm] = useState<Template>(template);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setForm(template);
    setShowPreview(false);
  }, [template]);

  function insertVariable(variable: string) {
    const el = textareaRef.current;
    if (!el) {
      setForm((f) => ({ ...f, messageBody: f.messageBody + variable }));
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const newBody =
      form.messageBody.slice(0, start) +
      variable +
      form.messageBody.slice(end);
    setForm((f) => ({ ...f, messageBody: newBody }));
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(
        start + variable.length,
        start + variable.length
      );
    }, 0);
  }

  function handleResetToDefault() {
    const defaultBody =
      DEFAULT_BODIES[form.reminderType]?.[form.language] ??
      form.messageBody;
    setForm((f) => ({ ...f, messageBody: defaultBody }));
    toast.info("Reset to default template");
  }

  async function handleSave() {
    setSaving(true);
    try {
      if (form.id) {
        const res = await fetch(`/api/settings/templates/${form.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error();
        const updated = await res.json();
        onSave(updated);
      } else {
        const res = await fetch("/api/settings/templates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error();
        const created = await res.json();
        onSave(created);
      }
      toast.success("Template saved!");
      onClose();
    } catch {
      toast.error("Failed to save template");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl w-full max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-semibold text-gray-800">
              Edit: {form.templateName}
            </DialogTitle>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </DialogHeader>

        <div className="p-6 space-y-5">
          {/* Language selector */}
          <div>
            <Label className="text-sm text-gray-600 mb-2 block">Language</Label>
            <div className="flex gap-2">
              {(["EN", "BN"] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    const newBody =
                      DEFAULT_BODIES[form.reminderType]?.[lang];
                    setForm((f) => ({
                      ...f,
                      language: lang,
                      messageBody: newBody ?? f.messageBody,
                    }));
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors min-h-[44px] ${
                    form.language === lang
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-teal-400"
                  }`}
                >
                  {lang === "EN" ? "English" : "বাংলা"}
                </button>
              ))}
            </div>
          </div>

          {/* Message body */}
          <div>
            <Label className="text-sm text-gray-600 mb-2 block">
              Message Content
            </Label>
            <Textarea
              ref={textareaRef}
              value={form.messageBody}
              onChange={(e) =>
                setForm((f) => ({ ...f, messageBody: e.target.value }))
              }
              rows={6}
              className="font-mono text-sm resize-none"
              placeholder="Enter message content with {{variables}}..."
            />
          </div>

          {/* Variable buttons */}
          <div>
            <Label className="text-xs text-gray-500 mb-2 block uppercase tracking-wide">
              Insert Variable
            </Label>
            <div className="flex flex-wrap gap-2">
              {VARIABLES.map((v) => (
                <button
                  key={v.value}
                  onClick={() => insertVariable(v.value)}
                  className="px-3 py-1.5 text-xs rounded-lg bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 transition-colors font-medium"
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Button toggles */}
          <div>
            <Label className="text-xs text-gray-500 mb-3 block uppercase tracking-wide">
              Response Buttons
            </Label>
            <div className="space-y-3">
              {[
                {
                  key: "hasConfirmButton" as const,
                  label: "Show Confirm Button",
                },
                { key: "hasCancelButton" as const, label: "Show Cancel Button" },
                {
                  key: "hasRescheduleButton" as const,
                  label: "Show Reschedule Button",
                },
                { key: "hasCallButton" as const, label: "Show Call Button" },
              ].map((btn) => (
                <div
                  key={btn.key}
                  className="flex items-center justify-between py-2"
                >
                  <span className="text-sm text-gray-700">{btn.label}</span>
                  <Switch
                    checked={form[btn.key]}
                    onCheckedChange={(v) =>
                      setForm((f) => ({ ...f, [btn.key]: v }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Live preview */}
          <div>
            <button
              onClick={() => setShowPreview((p) => !p)}
              className="flex items-center gap-2 text-sm text-teal-600 font-medium mb-3 hover:text-teal-700"
            >
              <Eye className="w-4 h-4" />
              {showPreview ? "Hide Preview" : "Show Preview"}
            </button>

            {showPreview && (
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Preview (sample data)
                </p>
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {renderPreview(form.messageBody)}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {form.hasConfirmButton && (
                      <span className="px-3 py-1 bg-teal-600 text-white text-xs rounded-full">
                        Confirm
                      </span>
                    )}
                    {form.hasCancelButton && (
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                        Cancel
                      </span>
                    )}
                    {form.hasRescheduleButton && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                        Reschedule
                      </span>
                    )}
                    {form.hasCallButton && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        Call Us
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex flex-col-reverse sm:flex-row gap-2 sm:justify-end sticky bottom-0 bg-white">
          <Button
            variant="outline"
            onClick={handleResetToDefault}
            className="gap-2 min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            Reset to Default
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Template"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
