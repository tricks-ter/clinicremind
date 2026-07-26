"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { completeOnboarding } from "@/lib/actions/auth";
import {
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Loader2,
  UserRound,
  Bell,
  Eye,
  Rocket,
  Stethoscope,
  Phone,
  Clock,
  LayoutDashboard,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const STEPS = [
  { id: 1, label: "Add Doctor", icon: UserRound },
  { id: 2, label: "Reminders", icon: Bell },
  { id: 3, label: "Preview", icon: Eye },
  { id: 4, label: "Done!", icon: Rocket },
];

interface DoctorForm {
  name: string;
  specialty: string;
  phone: string;
}

interface ReminderSettings {
  smsEnabled: boolean;
  reminderAt24h: boolean;
  reminderAt2h: boolean;
  includeClinicName: boolean;
  includeDoctorName: boolean;
}

interface Props {
  userId: string;
}

export function OnboardingClient({ userId }: Props) {
  const router = useRouter();
  const { update: updateSession } = useSession();
  const [currentStep, setCurrentStep] = useState(1);
  const [isPending, startTransition] = useTransition();

  const [doctor, setDoctor] = useState<DoctorForm>({
    name: "",
    specialty: "",
    phone: "",
  });

  const [settings, setSettings] = useState<ReminderSettings>({
    smsEnabled: true,
    reminderAt24h: true,
    reminderAt2h: true,
    includeClinicName: true,
    includeDoctorName: true,
  });

  const doctorErrors: Partial<DoctorForm> = {};
  if (currentStep === 1) {
    if (!doctor.name.trim()) doctorErrors.name = "Doctor name is required";
    if (!doctor.specialty.trim())
      doctorErrors.specialty = "Specialty is required";
  }

  function handleNext() {
    if (currentStep === 1) {
      if (!doctor.name.trim() || !doctor.specialty.trim()) {
        toast.error("Please fill in doctor name and specialty");
        return;
      }
    }
    setCurrentStep((s) => Math.min(s + 1, 4));
  }

  function handleBack() {
    setCurrentStep((s) => Math.max(s - 1, 1));
  }

  function handleComplete() {
    startTransition(async () => {
      const result = await completeOnboarding(userId, {
        name: doctor.name,
        specialization: doctor.specialty || undefined,
        phone: doctor.phone || undefined,
      });

      if (result.error) {
        toast.error(result.error);
        return;
      }

      // Refresh the JWT so middleware sees onboardingCompleted: true
      await updateSession({ onboardingCompleted: true });
      toast.success("Setup complete! Welcome to ClinicRemind!");
      router.push("/dashboard");
    });
  }

  const sampleMessage = `Dear Patient, your appointment with ${doctor.name || "Dr. Rahman"}${settings.includeDoctorName && doctor.specialty ? ` (${doctor.specialty})` : ""} is scheduled for tomorrow at 10:00 AM.${settings.includeClinicName ? " — Rahman Medical Center" : ""} Please confirm or call us to reschedule.`;

  return (
    <div className="w-full max-w-2xl mx-auto py-4">
      {/* Step Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-5 h-0.5 bg-gray-200">
            <div
              className="h-full bg-teal-500 transition-all duration-500"
              style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
            />
          </div>
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isCompleted = step.id < currentStep;
            const isCurrent = step.id === currentStep;
            return (
              <div
                key={step.id}
                className="flex flex-col items-center gap-2 relative z-10"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isCompleted
                      ? "bg-teal-500 border-teal-500 text-white"
                      : isCurrent
                        ? "bg-white border-teal-500 text-teal-600"
                        : "bg-white border-gray-200 text-gray-400"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:block ${isCurrent ? "text-teal-600" : isCompleted ? "text-gray-600" : "text-gray-400"}`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
        <CardContent className="p-6 sm:p-8">
          {/* Step 1: Add First Doctor */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
                  <Stethoscope className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Add Your First Doctor
                </h2>
                <p className="text-gray-500 text-sm">
                  Start by adding a doctor to your clinic. You can add more
                  later.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-gray-700 font-medium">
                    Doctor&apos;s Full Name <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    placeholder="Dr. Karim Uddin"
                    value={doctor.name}
                    onChange={(e) =>
                      setDoctor((d) => ({ ...d, name: e.target.value }))
                    }
                    className="h-11 border-gray-200 focus:border-teal-500"
                  />
                  {doctorErrors.name && (
                    <p className="text-xs text-red-500">{doctorErrors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-gray-700 font-medium">
                    Specialty <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    placeholder="General Physician, Cardiologist..."
                    value={doctor.specialty}
                    onChange={(e) =>
                      setDoctor((d) => ({ ...d, specialty: e.target.value }))
                    }
                    className="h-11 border-gray-200 focus:border-teal-500"
                  />
                  {doctorErrors.specialty && (
                    <p className="text-xs text-red-500">
                      {doctorErrors.specialty}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-gray-700 font-medium">
                    Direct Phone{" "}
                    <span className="text-gray-400 font-normal">(optional)</span>
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="+880 1XXXXXXXXX"
                      value={doctor.phone}
                      onChange={(e) =>
                        setDoctor((d) => ({ ...d, phone: e.target.value }))
                      }
                      className="h-11 pl-10 border-gray-200 focus:border-teal-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Reminder Settings */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
                  <Bell className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Configure Reminders
                </h2>
                <p className="text-gray-500 text-sm">
                  Choose when and how to remind your patients
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    key: "smsEnabled" as const,
                    icon: Phone,
                    title: "SMS Reminders",
                    description: "Send reminders via SMS to patients",
                    badge: "Recommended",
                  },
                  {
                    key: "reminderAt24h" as const,
                    icon: Clock,
                    title: "24-hour Reminder",
                    description: "Remind patient one day before appointment",
                    badge: null,
                  },
                  {
                    key: "reminderAt2h" as const,
                    icon: Clock,
                    title: "2-hour Reminder",
                    description: "Remind patient 2 hours before appointment",
                    badge: null,
                  },
                  {
                    key: "includeClinicName" as const,
                    icon: null,
                    title: "Include Clinic Name",
                    description: "Add your clinic name to the message",
                    badge: null,
                  },
                  {
                    key: "includeDoctorName" as const,
                    icon: null,
                    title: "Include Doctor Name",
                    description: "Mention the doctor's name in reminders",
                    badge: null,
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                      settings[item.key]
                        ? "border-teal-200 bg-teal-50"
                        : "border-gray-200 bg-white"
                    }`}
                    onClick={() =>
                      setSettings((s) => ({
                        ...s,
                        [item.key]: !s[item.key],
                      }))
                    }
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-800 text-sm">
                            {item.title}
                          </span>
                          {item.badge && (
                            <Badge
                              variant="secondary"
                              className="text-xs bg-teal-100 text-teal-700"
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`w-11 h-6 rounded-full transition-colors relative ${
                        settings[item.key] ? "bg-teal-500" : "bg-gray-200"
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                          settings[item.key]
                            ? "translate-x-6"
                            : "translate-x-1"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Preview */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
                  <Eye className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Reminder Preview
                </h2>
                <p className="text-gray-500 text-sm">
                  Here&apos;s how your reminders will look to patients
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-900 rounded-2xl p-4 max-w-xs mx-auto shadow-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">
                        ClinicRemind
                      </p>
                      <p className="text-gray-400 text-xs">SMS Message</p>
                    </div>
                    <span className="ml-auto text-gray-400 text-xs">Now</span>
                  </div>
                  <div className="bg-teal-500 rounded-2xl rounded-tl-none px-3 py-2.5 max-w-[85%]">
                    <p className="text-white text-xs leading-relaxed">
                      {sampleMessage}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                    <p className="text-xs text-gray-500 mb-1">Timing</p>
                    <div className="space-y-1">
                      {settings.reminderAt24h && (
                        <p className="text-xs text-gray-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-teal-500" />{" "}
                          24h before
                        </p>
                      )}
                      {settings.reminderAt2h && (
                        <p className="text-xs text-gray-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-teal-500" /> 2h
                          before
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                    <p className="text-xs text-gray-500 mb-1">Channel</p>
                    <p className="text-xs text-gray-700 flex items-center gap-1">
                      <CheckCircle2
                        className={`w-3 h-3 ${settings.smsEnabled ? "text-teal-500" : "text-gray-300"}`}
                      />{" "}
                      SMS
                      {settings.smsEnabled ? " Active" : " Off"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Complete */}
          {currentStep === 4 && (
            <div className="text-center space-y-6 py-4">
              <div className="relative w-24 h-24 mx-auto">
                <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center">
                  <Rocket className="w-12 h-12 text-teal-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-lg">🎉</span>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-800">
                  You&apos;re All Set!
                </h2>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  Your clinic is configured and ready. Start adding appointments
                  and let ClinicRemind handle the reminders automatically.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                {[
                  {
                    emoji: "👨‍⚕️",
                    title: "1 Doctor Added",
                    sub: doctor.name || "Your doctor",
                  },
                  {
                    emoji: "📱",
                    title: "SMS Enabled",
                    sub: "Patients will be notified",
                  },
                  {
                    emoji: "⏰",
                    title: "Auto Reminders",
                    sub: "Set and forget",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-teal-50 border border-teal-100 rounded-xl p-3"
                  >
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <p className="font-semibold text-gray-800 text-xs">
                      {item.title}
                    </p>
                    <p className="text-gray-500 text-xs">{item.sub}</p>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleComplete}
                disabled={isPending}
                className="w-full sm:w-auto px-8 h-12 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-base rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Setting up...
                  </>
                ) : (
                  <>
                    <LayoutDashboard className="w-5 h-5 mr-2" />
                    Go to Dashboard
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Navigation Buttons */}
          {currentStep < 4 && (
            <div className="flex justify-between mt-8 pt-4 border-t border-gray-100">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="flex items-center gap-2 border-gray-200"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </Button>
              <Button
                onClick={handleNext}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6"
              >
                {currentStep === 3 ? "Finish Setup" : "Next"}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
