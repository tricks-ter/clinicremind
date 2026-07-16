import { db } from '@/lib/db'
import { whatsappService } from '@/lib/whatsapp/service'
import { buildReminderMessage } from '@/lib/whatsapp/templates'
import type { ReminderType } from '@prisma/client'

const REMINDER_WINDOW_MINUTES = 15

interface AppointmentWithRelations {
  id: string
  scheduledAt: Date
  title: string
  notes: string | null
  doctorName: string | null
  patient: { firstName: string; lastName: string; phone: string; optOutReminders: boolean }
  clinic: { id: string; name: string; address: string | null }
  reminders: { type: ReminderType; sentAt: Date | null }[]
}

/**
 * Find appointments that need a specific reminder type.
 * Uses a 15-minute scheduling window to handle cron tick imprecision.
 */
async function getRequiringReminder(
  type: ReminderType,
  now: Date
): Promise<AppointmentWithRelations[]> {
  const windowMs = REMINDER_WINDOW_MINUTES * 60 * 1000

  // Offset from appointment time when this reminder should fire
  const offsetHours: Record<ReminderType, number | null> = {
    DAY_BEFORE: 24,
    HOURS_BEFORE: 2,
    HOURS_48: 48,
    HOURS_24: 24,
    HOURS_2: 2,
    FOLLOW_UP: -1, // 1 hour AFTER the appointment
    CUSTOM: null,
  }

  const hoursOffset = offsetHours[type]
  if (hoursOffset === null) return []

  // For FOLLOW_UP the appointment is in the past; for others it's in the future
  const targetMs = hoursOffset > 0
    ? now.getTime() + hoursOffset * 3600 * 1000
    : now.getTime() - Math.abs(hoursOffset) * 3600 * 1000

  const windowStart = new Date(targetMs - windowMs)
  const windowEnd = new Date(targetMs + windowMs)

  const appointments = await db.appointment.findMany({
    where: {
      scheduledAt: { gte: windowStart, lte: windowEnd },
      status: { in: ['PENDING', 'CONFIRMED'] },
      deletedAt: null,
      patient: { optOutReminders: false },
      // Exclude appointments that already have this reminder sent
      reminders: {
        none: {
          type,
          deliveryStatus: { in: ['SENT', 'DELIVERED'] },
        },
      },
    },
    include: {
      patient: { select: { firstName: true, lastName: true, phone: true, optOutReminders: true } },
      clinic: { select: { id: true, name: true, address: true } },
      reminders: { select: { type: true, sentAt: true } },
    },
  })

  return appointments as AppointmentWithRelations[]
}

async function recordReminderSent(
  appointmentId: string,
  clinicId: string,
  type: ReminderType,
  messageBody: string,
  messageId: string
): Promise<void> {
  await db.reminder.create({
    data: {
      appointmentId,
      clinicId,
      type,
      scheduledAt: new Date(),
      sentAt: new Date(),
      status: 'SENT',
      deliveryStatus: 'SENT',
      messageBody,
      errorMessage: null,
    },
  })

  console.log(`[SCHEDULER] Reminder sent - appointmentId=${appointmentId} type=${type} msgId=${messageId}`)
}

async function recordReminderFailed(
  appointmentId: string,
  clinicId: string,
  type: ReminderType,
  error: string
): Promise<void> {
  await db.reminder.create({
    data: {
      appointmentId,
      clinicId,
      type,
      scheduledAt: new Date(),
      status: 'FAILED',
      deliveryStatus: 'FAILED',
      errorMessage: error,
    },
  })
}

async function processReminderBatch(
  type: ReminderType,
  now: Date
): Promise<{ sent: number; errors: number }> {
  const appointments = await getRequiringReminder(type, now)
  let sent = 0
  let errors = 0

  for (const apt of appointments) {
    try {
      // Cast to AppointmentForReminder shape expected by buildReminderMessage
      const appointmentForTemplate = {
        ...apt,
        clinicId: apt.clinic.id,
        patientId: apt.patient.phone,
        doctorId: null,
        description: null,
        durationMin: 30,
        source: 'MANUAL' as const,
        status: 'PENDING' as const,
        cancellationReason: null,
        createdBy: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
        doctor: null,
      }

      const message = await buildReminderMessage(appointmentForTemplate as never, type)
      const result = await whatsappService.send(apt.patient.phone, message)

      if (result.success) {
        await recordReminderSent(apt.id, apt.clinic.id, type, message, result.messageId)
        sent++
      } else {
        await recordReminderFailed(apt.id, apt.clinic.id, type, result.error || 'Unknown error')
        errors++
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err)
      console.error(`[SCHEDULER] Failed to send ${type} reminder for appointment ${apt.id}:`, errorMessage)
      try {
        await recordReminderFailed(apt.id, apt.clinic.id, type, errorMessage)
      } catch (dbErr) {
        console.error('[SCHEDULER] Failed to record reminder failure:', dbErr)
      }
      errors++
    }
  }

  return { sent, errors }
}

export async function checkAndSendReminders(): Promise<{ sent: number; errors: number }> {
  const now = new Date()
  let totalSent = 0
  let totalErrors = 0

  const reminderTypes: ReminderType[] = ['DAY_BEFORE', 'HOURS_BEFORE', 'FOLLOW_UP', 'HOURS_48', 'HOURS_24', 'HOURS_2']

  for (const type of reminderTypes) {
    const { sent, errors } = await processReminderBatch(type, now)
    totalSent += sent
    totalErrors += errors
  }

  console.log(`[SCHEDULER] Run complete: sent=${totalSent} errors=${totalErrors}`)
  return { sent: totalSent, errors: totalErrors }
}
