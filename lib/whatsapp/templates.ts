import type { ReminderType } from '@prisma/client'
import type { Appointment, Patient, Clinic } from '@prisma/client'

export type AppointmentForReminder = Appointment & {
  patient: Patient
  clinic: Clinic
  doctor?: { name: string } | null
}

const TEMPLATES: Record<string, string> = {
  DAY_BEFORE_EN: `🏥 *{{clinic_name}}* এর সাথে আপনার অ্যাপয়েন্টমেন্টের রিমাইন্ডার

নমস্কার *{{patient_name}}*! 👋

আগামীকাল *{{appointment_date}}* তারিখে আপনার অ্যাপয়েন্টমেন্ট:

⏰ সময়: *{{appointment_time}}*
👨‍⚕️ ডাক্তার: *{{doctor_name}}*
🦷 চিকিৎসা: *{{treatment_type}}*
📍 ঠিকানা: *{{clinic_address}}*

{{notes_section}}

আপনি কি আসতে পারবেন?

[✅ হ্যাঁ, আসব]  [❌ না, সময় বদলান]  [📞 ফোন করুন]

Reply STOP to opt out`,

  HOURS_BEFORE_EN: `🏥 *{{clinic_name}}* - আজকের অ্যাপয়েন্টমেন্ট রিমাইন্ডার

হ্যালো *{{patient_name}}*!

আজ *{{appointment_time}}* এ আপনার অ্যাপয়েন্টমেন্ট আছে *{{doctor_name}}* ডাক্তারের সাথে।

আমরা আপনার অপেক্ষায় আছি! 😊

[✅ আসছি]  [❌ আসতে পারব না]`,

  FOLLOW_UP_EN: `🏥 *{{clinic_name}}* - ফলো-আপ

হ্যালো *{{patient_name}}*,

আমরা এখনো আপনার *{{appointment_time}}* এর অ্যাপয়েন্টমেন্টের রেসপন্স পাইনি।

আপনি কি আসবেন?

[✅ হ্যাঁ, নিশ্চিত করুন]  [📞 আমাকে কল করুন]  [❌ বাতিল করুন]`,

  // Aliases for schema enum names
  HOURS_24_EN: `🏥 *{{clinic_name}}* এর সাথে আপনার অ্যাপয়েন্টমেন্টের রিমাইন্ডার

নমস্কার *{{patient_name}}*! 👋

আগামীকাল *{{appointment_date}}* তারিখে আপনার অ্যাপয়েন্টমেন্ট:

⏰ সময়: *{{appointment_time}}*
👨‍⚕️ ডাক্তার: *{{doctor_name}}*
🦷 চিকিৎসা: *{{treatment_type}}*
📍 ঠিকানা: *{{clinic_address}}*

{{notes_section}}

আপনি কি আসতে পারবেন?

[✅ হ্যাঁ, আসব]  [❌ না, সময় বদলান]  [📞 ফোন করুন]

Reply STOP to opt out`,

  HOURS_2_EN: `🏥 *{{clinic_name}}* - আজকের অ্যাপয়েন্টমেন্ট রিমাইন্ডার

হ্যালো *{{patient_name}}*!

আজ *{{appointment_time}}* এ আপনার অ্যাপয়েন্টমেন্ট আছে *{{doctor_name}}* ডাক্তারের সাথে।

আমরা আপনার অপেক্ষায় আছি! 😊

[✅ আসছি]  [❌ আসতে পারব না]`,

  HOURS_48_EN: `🏥 *{{clinic_name}}* এর সাথে আপনার অ্যাপয়েন্টমেন্টের রিমাইন্ডার

নমস্কার *{{patient_name}}*! 👋

*{{appointment_date}}* তারিখে আপনার অ্যাপয়েন্টমেন্ট:

⏰ সময়: *{{appointment_time}}*
👨‍⚕️ ডাক্তার: *{{doctor_name}}*
🦷 চিকিৎসা: *{{treatment_type}}*
📍 ঠিকানা: *{{clinic_address}}*

{{notes_section}}

আপনি কি আসতে পারবেন?

[✅ হ্যাঁ, আসব]  [❌ না, সময় বদলান]  [📞 ফোন করুন]

Reply STOP to opt out`,
}

function replaceVariables(template: string, variables: Record<string, string>): string {
  let result = template
  for (const [key, value] of Object.entries(variables)) {
    result = result.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value)
  }
  return result
}

/** Format a Date to Bangladeshi date string, e.g. "১৬ জুলাই, ২০২৬" */
function formatDateBD(date: Date): string {
  return new Intl.DateTimeFormat('bn-BD', {
    timeZone: 'Asia/Dhaka',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

/** Format a Date to Bangladeshi time string, e.g. "সকাল ১০:৩০" */
function formatTimeBD(date: Date): string {
  return new Intl.DateTimeFormat('bn-BD', {
    timeZone: 'Asia/Dhaka',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export async function buildReminderMessage(
  appointment: AppointmentForReminder,
  type: ReminderType
): Promise<string> {
  const templateKey = `${type}_EN`
  const template = TEMPLATES[templateKey]

  if (!template) {
    throw new Error(`No template found for reminder type: ${type}`)
  }

  const patientName = `${appointment.patient.firstName} ${appointment.patient.lastName}`.trim()
  const doctorName = appointment.doctor?.name || appointment.doctorName || 'ডাক্তার'

  const variables: Record<string, string> = {
    clinic_name: appointment.clinic.name,
    patient_name: patientName,
    appointment_date: formatDateBD(appointment.scheduledAt),
    appointment_time: formatTimeBD(appointment.scheduledAt),
    doctor_name: doctorName,
    treatment_type: appointment.title || 'সাধারণ ভিজিট',
    clinic_address: appointment.clinic.address || '',
    notes_section: appointment.notes ? `📝 নোট: ${appointment.notes}` : '',
  }

  return replaceVariables(template, variables)
}
