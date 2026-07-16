import { db } from '@/lib/db'
import { whatsappService } from './service'

/**
 * Map a phone number to its most recent pending/scheduled appointment.
 * Twilio sends phone numbers as "whatsapp:+8801XXXXXXXXX".
 */
async function findActiveAppointmentId(rawPhone: string): Promise<string | null> {
  const normalised = rawPhone.replace(/^whatsapp:/i, '').replace(/\D/g, '')

  // Try exact match first, then suffix match
  const patient = await db.patient.findFirst({
    where: {
      OR: [
        { phone: rawPhone },
        { phone: normalised },
        { phone: { endsWith: normalised.slice(-10) } },
      ],
    },
    include: {
      appointments: {
        where: { status: { in: ['PENDING', 'SCHEDULED', 'CONFIRMED'] }, deletedAt: null },
        orderBy: { scheduledAt: 'asc' },
        take: 1,
      },
    },
  })

  return patient?.appointments?.[0]?.id ?? null
}

async function updateAppointmentStatus(
  appointmentId: string,
  status: 'CONFIRMED' | 'CANCELLED'
): Promise<void> {
  await db.appointment.update({
    where: { id: appointmentId },
    data: { status },
  })

  // Mark any pending reminders for this appointment as READ
  await db.reminder.updateMany({
    where: { appointmentId, deliveryStatus: { in: ['SENT', 'DELIVERED'] } },
    data: {
      patientResponse: status === 'CONFIRMED' ? 'CONFIRMED' : 'CANCELLED',
      respondedAt: new Date(),
    },
  })
}

async function sendReply(to: string, message: string): Promise<void> {
  await whatsappService.sendMessage(to, message)
}

async function notifyStaff(message: string): Promise<void> {
  // Log for now; a future implementation could send an in-app notification
  // or push to a Slack / email channel.
  console.log(`[STAFF NOTIFY] ${message}`)
}

export interface TwilioWebhookBody {
  From: string
  Body: string
  MessageSid?: string
  AccountSid?: string
  [key: string]: string | undefined
}

/** Handle incoming WhatsApp messages (button responses from patients). */
export async function handleIncomingMessage(body: TwilioWebhookBody): Promise<void> {
  const from = body.From
  const bodyText = (body.Body || '').trim()

  if (!from || !bodyText) {
    console.warn('[WEBHOOK] Missing From or Body in incoming message')
    return
  }

  const appointmentId = await findActiveAppointmentId(from)

  if (!appointmentId) {
    console.warn(`[WEBHOOK] No active appointment found for ${from}`)
    await sendReply(from, 'আপনার কোনো সক্রিয় অ্যাপয়েন্টমেন্ট পাওয়া যায়নি। অনুগ্রহ করে ক্লিনিকে যোগাযোগ করুন।')
    return
  }

  const lower = bodyText.toLowerCase()

  if (
    lower.includes('confirm') ||
    lower.includes('হ্যাঁ') ||
    lower.includes('আসব') ||
    lower.includes('আসছি')
  ) {
    await updateAppointmentStatus(appointmentId, 'CONFIRMED')
    await sendReply(from, '✅ ধন্যবাদ! আপনার অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে। দেখা হবে!')
  } else if (
    lower.includes('cancel') ||
    lower.includes('না') ||
    lower.includes('বাতিল') ||
    lower.includes('পারব না')
  ) {
    await updateAppointmentStatus(appointmentId, 'CANCELLED')
    await sendReply(
      from,
      'ঠিক আছে, অ্যাপয়েন্টমেন্ট বাতিল করা হয়েছে। নতুন সময়ের জন্য যোগাযোগ করুন।'
    )
  } else if (
    lower.includes('call') ||
    lower.includes('ফোন') ||
    lower.includes('কল')
  ) {
    await notifyStaff(`${from} ফোন চেয়েছেন - কল ব্যাক করুন`)
    await sendReply(from, 'আমরা শীঘ্রই আপনাকে কল করব। ধন্যবাদ!')
  } else if (lower.includes('stop')) {
    // Opt-out request
    await db.patient.updateMany({
      where: {
        OR: [
          { phone: from },
          { phone: from.replace(/^whatsapp:/i, '').replace(/\D/g, '') },
        ],
      },
      data: { optOutReminders: true },
    })
    await sendReply(from, 'আপনাকে রিমাইন্ডার তালিকা থেকে সরিয়ে দেওয়া হয়েছে।')
  } else {
    await sendReply(
      from,
      'আপনার বার্তা পেয়েছি। কোনো সহায়তার জন্য ক্লিনিকে যোগাযোগ করুন।'
    )
  }
}
