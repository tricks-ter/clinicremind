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

    const settings = await prisma.reminderSettings.findUnique({
      where: { clinicId: clinic.id },
    });

    return NextResponse.json(
      settings ?? {
        sendDayBefore: true,
        dayBeforeTime: "18:00",
        sendHoursBefore: true,
        hoursBeforeCount: 2,
        hoursBeforeTime: "09:00",
        sendFollowUpIfNoResponse: false,
        followUpHoursBefore: 1,
      }
    );
  } catch (error) {
    console.error("GET /api/settings/reminder error:", error);
    return NextResponse.json(
      { error: "Failed to fetch reminder settings" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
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
    const {
      sendDayBefore,
      dayBeforeTime,
      sendHoursBefore,
      hoursBeforeCount,
      sendFollowUpIfNoResponse,
      followUpHoursBefore,
    } = body;

    const settings = await prisma.reminderSettings.upsert({
      where: { clinicId: clinic.id },
      create: {
        clinicId: clinic.id,
        sendDayBefore: sendDayBefore ?? true,
        dayBeforeTime: dayBeforeTime ?? "18:00",
        sendHoursBefore: sendHoursBefore ?? true,
        hoursBeforeCount: hoursBeforeCount ?? 2,
        sendFollowUpIfNoResponse: sendFollowUpIfNoResponse ?? false,
        followUpHoursBefore: followUpHoursBefore ?? 1,
      },
      update: {
        sendDayBefore: sendDayBefore ?? true,
        dayBeforeTime: dayBeforeTime ?? "18:00",
        sendHoursBefore: sendHoursBefore ?? true,
        hoursBeforeCount: hoursBeforeCount ?? 2,
        sendFollowUpIfNoResponse: sendFollowUpIfNoResponse ?? false,
        followUpHoursBefore: followUpHoursBefore ?? 1,
      },
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("PUT /api/settings/reminder error:", error);
    return NextResponse.json(
      { error: "Failed to save reminder settings" },
      { status: 500 }
    );
  }
}
