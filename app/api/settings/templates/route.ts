import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

async function getClinicForUser(userId: string) {
  const member = await prisma.clinicMember.findFirst({
    where: { userId },
    include: { clinic: true },
  });
  return member?.clinic ?? null;
}

const DEFAULT_TEMPLATES = [
  {
    templateName: "Day Before Reminder",
    reminderType: "DAY_BEFORE" as const,
    messageBody:
      "Dear {{patientName}}, this is a reminder that you have an appointment with {{doctorName}} at {{clinicName}} tomorrow, {{date}} at {{time}}. Reply CONFIRM to confirm or CANCEL to cancel. Address: {{address}}",
    language: "EN" as const,
    hasConfirmButton: true,
    hasCancelButton: true,
    hasRescheduleButton: false,
    hasCallButton: false,
    isActive: true,
  },
  {
    templateName: "Hours Before Reminder",
    reminderType: "HOURS_BEFORE" as const,
    messageBody:
      "Reminder: Your appointment with {{doctorName}} at {{clinicName}} is in {{hoursCount}} hours ({{time}}). Please arrive 10 minutes early. For queries call us.",
    language: "EN" as const,
    hasConfirmButton: true,
    hasCancelButton: true,
    hasRescheduleButton: false,
    hasCallButton: true,
    isActive: true,
  },
  {
    templateName: "Follow-Up Reminder",
    reminderType: "FOLLOW_UP" as const,
    messageBody:
      "Hi {{patientName}}, we noticed you haven't confirmed your appointment with {{doctorName}} at {{clinicName}} on {{date}} at {{time}}. Please reply CONFIRM or CANCEL. Thank you!",
    language: "EN" as const,
    hasConfirmButton: true,
    hasCancelButton: true,
    hasRescheduleButton: true,
    hasCallButton: false,
    isActive: true,
  },
];

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    const templates = await prisma.messageTemplate.findMany({
      where: { clinicId: clinic.id },
      orderBy: { reminderType: "asc" },
    });

    // Return defaults if none exist yet
    if (templates.length === 0) {
      return NextResponse.json({ templates: DEFAULT_TEMPLATES, isDefault: true });
    }

    return NextResponse.json({ templates, isDefault: false });
  } catch (error) {
    console.error("GET /api/settings/templates error:", error);
    return NextResponse.json(
      { error: "Failed to fetch templates" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    const body = await request.json();
    const template = await prisma.messageTemplate.create({
      data: { ...body, clinicId: clinic.id },
    });

    return NextResponse.json(template, { status: 201 });
  } catch (error) {
    console.error("POST /api/settings/templates error:", error);
    return NextResponse.json(
      { error: "Failed to create template" },
      { status: 500 }
    );
  }
}
