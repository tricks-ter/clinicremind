"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Save, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface ReminderSettings {
  sendDayBefore: boolean;
  dayBeforeTime: string;
  sendHoursBefore: boolean;
  hoursBeforeCount: number;
  sendFollowUpIfNoResponse: boolean;
  followUpHoursBefore: number;
}

const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const h = String(i).padStart(2, "0");
  return { value: `${h}:00`, label: `${h}:00` };
});

const HOURS_OPTIONS = [1, 2, 3, 4, 6, 12, 24, 48];

const FOLLOW_UP_OPTIONS = [
  { value: 1, label: "1 hour before appointment" },
  { value: 2, label: "2 hours before appointment" },
  { value: 4, label: "4 hours before appointment" },
  { value: 24, label: "24 hours before appointment" },
];

export function ReminderScheduleTab() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<ReminderSettings>({
    sendDayBefore: true,
    dayBeforeTime: "18:00",
    sendHoursBefore: true,
    hoursBeforeCount: 2,
    sendFollowUpIfNoResponse: false,
    followUpHoursBefore: 1,
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    try {
      const res = await fetch("/api/settings/reminder");
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
      }
    } catch {
      toast.error("Failed to load reminder settings");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/settings/reminder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error();
      toast.success("Settings saved successfully!");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 max-w-xl">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border-0 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-9 w-40" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-xl">
      {/* Day Before Reminder */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-semibold text-gray-800">
                Send Day-Before Reminder
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                পরের দিনের অ্যাপয়েন্টমেন্ট রিমাইন্ডার পাঠান
              </p>
            </div>
            <Switch
              checked={settings.sendDayBefore}
              onCheckedChange={(v) =>
                setSettings((s) => ({ ...s, sendDayBefore: v }))
              }
            />
          </div>

          {settings.sendDayBefore && (
            <div className="pt-3 border-t border-gray-100">
              <Label className="text-sm text-gray-600 mb-2 block">
                Send Time:
              </Label>
              <Select
                value={settings.dayBeforeTime}
                onValueChange={(v) =>
                  setSettings((s) => ({ ...s, dayBeforeTime: v }))
                }
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIME_OPTIONS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hours Before Reminder */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-semibold text-gray-800">
                Send Hours-Before Reminder
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                কয়েক ঘণ্টা আগে রিমাইন্ডার পাঠান
              </p>
            </div>
            <Switch
              checked={settings.sendHoursBefore}
              onCheckedChange={(v) =>
                setSettings((s) => ({ ...s, sendHoursBefore: v }))
              }
            />
          </div>

          {settings.sendHoursBefore && (
            <div className="pt-3 border-t border-gray-100 space-y-3">
              <div>
                <Label className="text-sm text-gray-600 mb-2 block">
                  Hours Before:
                </Label>
                <Select
                  value={String(settings.hoursBeforeCount)}
                  onValueChange={(v) =>
                    setSettings((s) => ({
                      ...s,
                      hoursBeforeCount: Number(v),
                    }))
                  }
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {HOURS_OPTIONS.map((h) => (
                      <SelectItem key={h} value={String(h)}>
                        {h} {h === 1 ? "hour" : "hours"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-teal-50 rounded-lg p-3">
                <Info className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                <span>
                  Send time is auto-calculated based on appointment time minus{" "}
                  {settings.hoursBeforeCount}{" "}
                  {settings.hoursBeforeCount === 1 ? "hour" : "hours"}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Follow-up Reminder */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-semibold text-gray-800">
                Follow-up if No Response
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                সাড়া না পেলে ফলো-আপ পাঠান
              </p>
            </div>
            <Switch
              checked={settings.sendFollowUpIfNoResponse}
              onCheckedChange={(v) =>
                setSettings((s) => ({ ...s, sendFollowUpIfNoResponse: v }))
              }
            />
          </div>

          {settings.sendFollowUpIfNoResponse && (
            <div className="pt-3 border-t border-gray-100">
              <Label className="text-sm text-gray-600 mb-2 block">
                Follow-up Timing:
              </Label>
              <Select
                value={String(settings.followUpHoursBefore)}
                onValueChange={(v) =>
                  setSettings((s) => ({
                    ...s,
                    followUpHoursBefore: Number(v),
                  }))
                }
              >
                <SelectTrigger className="w-56">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FOLLOW_UP_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={String(o.value)}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
      </Card>

      <Button
        onClick={handleSave}
        disabled={saving}
        className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]"
      >
        <Save className="w-4 h-4" />
        {saving ? "Saving..." : "Save Settings"}
      </Button>
    </div>
  );
}
