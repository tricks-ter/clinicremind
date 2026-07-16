import { PrismaClient } from "@prisma/client";
import { slugify } from "../lib/utils";

const db = new PrismaClient();

async function main() {
  // Create demo clinic
  const clinic = await db.clinic.upsert({
    where: { slug: "smile-dental" },
    update: {},
    create: {
      id: "clinic-demo",
      name: "Smile Dental Clinic",
      slug: "smile-dental",
      phone: "+880 1711-234567",
      email: "info@smiledental.com",
      address: "123 Gulshan Avenue, Dhaka 1212",
      timezone: "Asia/Dhaka",
      language: "EN",
    },
  });

  // Create demo user
  const user = await db.user.upsert({
    where: { email: "admin@smiledental.com" },
    update: {},
    create: {
      id: "user-demo",
      name: "Admin User",
      email: "admin@smiledental.com",
      password: "$2b$10$demo_hashed_password",
    },
  });

  // Link user to clinic
  await db.clinicMember.upsert({
    where: { clinicId_userId: { clinicId: clinic.id, userId: user.id } },
    update: {},
    create: {
      clinicId: clinic.id,
      userId: user.id,
      role: "OWNER",
    },
  });

  // Create patients
  const patientData = [
    { id: "p-1", firstName: "Ravi", lastName: "Kumar", phone: "+8801711400001", email: "ravi@example.com" },
    { id: "p-2", firstName: "Priya", lastName: "Singh", phone: "+8801711400002", email: "priya@example.com" },
    { id: "p-3", firstName: "Aman", lastName: "Hossain", phone: "+8801711400003" },
    { id: "p-4", firstName: "Fatima", lastName: "Begum", phone: "+8801711400004", email: "fatima@example.com" },
    { id: "p-5", firstName: "Kamal", lastName: "Uddin", phone: "+8801711400005" },
    { id: "p-6", firstName: "Nasrin", lastName: "Akter", phone: "+8801711400006", email: "nasrin@example.com" },
  ];

  for (const p of patientData) {
    await db.patient.upsert({
      where: { id: p.id },
      update: {},
      create: { ...p, clinicId: clinic.id },
    });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const appointments = [
    { id: "a-1", patientId: "p-1", scheduledAt: new Date(today.getTime() + 9 * 3600000), durationMin: 30, title: "Root Canal", doctorName: "Dr. Sharma", status: "CONFIRMED" as const, notes: "Patient requested morning slot" },
    { id: "a-2", patientId: "p-2", scheduledAt: new Date(today.getTime() + 9.5 * 3600000), durationMin: 45, title: "Teeth Cleaning", doctorName: "Dr. Rahman", status: "CONFIRMED" as const },
    { id: "a-3", patientId: "p-3", scheduledAt: new Date(today.getTime() + 10 * 3600000), durationMin: 30, title: "Cavity Filling", doctorName: "Dr. Karim", status: "PENDING" as const },
    { id: "a-4", patientId: "p-4", scheduledAt: new Date(today.getTime() + 11 * 3600000), durationMin: 60, title: "Tooth Extraction", doctorName: "Dr. Sharma", status: "CONFIRMED" as const, notes: "Requires anesthesia check" },
    { id: "a-5", patientId: "p-5", scheduledAt: new Date(today.getTime() + 11.5 * 3600000), durationMin: 15, title: "Braces Adjustment", doctorName: "Dr. Rahman", status: "PENDING" as const },
    { id: "a-6", patientId: "p-6", scheduledAt: new Date(today.getTime() + 14 * 3600000), durationMin: 30, title: "Teeth Whitening", doctorName: "Dr. Karim", status: "CANCELLED" as const },
    { id: "a-7", patientId: "p-1", scheduledAt: new Date(today.getTime() + 14.5 * 3600000), durationMin: 45, title: "Crown Placement", doctorName: "Dr. Sharma", status: "CONFIRMED" as const },
    { id: "a-8", patientId: "p-2", scheduledAt: new Date(today.getTime() + 15 * 3600000), durationMin: 30, title: "X-Ray & Checkup", doctorName: "Dr. Rahman", status: "PENDING" as const },
  ];

  for (const appt of appointments) {
    await db.appointment.upsert({
      where: { id: appt.id },
      update: { scheduledAt: appt.scheduledAt, status: appt.status },
      create: { ...appt, clinicId: clinic.id },
    });
  }

  // Yesterday appointments
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const yesterdayAppts = [
    { id: "a-y1", patientId: "p-3", scheduledAt: new Date(yesterday.getTime() + 10 * 3600000), durationMin: 30, title: "Consultation", doctorName: "Dr. Sharma", status: "COMPLETED" as const },
    { id: "a-y2", patientId: "p-4", scheduledAt: new Date(yesterday.getTime() + 11 * 3600000), durationMin: 45, title: "X-Ray", doctorName: "Dr. Rahman", status: "COMPLETED" as const },
    { id: "a-y3", patientId: "p-5", scheduledAt: new Date(yesterday.getTime() + 14 * 3600000), durationMin: 30, title: "Follow-up", doctorName: "Dr. Karim", status: "NO_SHOW" as const },
  ];

  for (const appt of yesterdayAppts) {
    await db.appointment.upsert({
      where: { id: appt.id },
      update: { scheduledAt: appt.scheduledAt },
      create: { ...appt, clinicId: clinic.id },
    });
  }

  // Tomorrow appointments
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const tomorrowAppts = [
    { id: "a-t1", patientId: "p-6", scheduledAt: new Date(tomorrow.getTime() + 9 * 3600000), durationMin: 30, title: "Routine Cleaning", doctorName: "Dr. Sharma", status: "PENDING" as const },
    { id: "a-t2", patientId: "p-1", scheduledAt: new Date(tomorrow.getTime() + 10 * 3600000), durationMin: 60, title: "Root Canal Cont.", doctorName: "Dr. Karim", status: "CONFIRMED" as const },
    { id: "a-t3", patientId: "p-2", scheduledAt: new Date(tomorrow.getTime() + 11 * 3600000), durationMin: 30, title: "Braces Check", doctorName: "Dr. Rahman", status: "PENDING" as const },
  ];

  for (const appt of tomorrowAppts) {
    await db.appointment.upsert({
      where: { id: appt.id },
      update: { scheduledAt: appt.scheduledAt },
      create: { ...appt, clinicId: clinic.id },
    });
  }

  // Add reminders for a couple appointments
  await db.reminder.upsert({
    where: { id: "r-1" },
    update: {},
    create: {
      id: "r-1",
      clinicId: clinic.id,
      appointmentId: "a-1",
      type: "HOURS_24",
      scheduledAt: new Date(today.getTime() - 24 * 3600000),
      sentAt: new Date(today.getTime() - 24 * 3600000 + 60000),
      deliveredAt: new Date(today.getTime() - 24 * 3600000 + 120000),
      status: "DELIVERED",
      messageBody: "Reminder: You have an appointment tomorrow at 9:00 AM",
    },
  });

  await db.reminder.upsert({
    where: { id: "r-2" },
    update: {},
    create: {
      id: "r-2",
      clinicId: clinic.id,
      appointmentId: "a-1",
      type: "HOURS_2",
      scheduledAt: new Date(today.getTime() + 7 * 3600000),
      status: "SCHEDULED",
      messageBody: "Reminder: Your appointment is in 2 hours",
    },
  });

  console.log("✅ Seed complete!");
  console.log(`  Clinic: ${clinic.name}`);
  console.log(`  Patients: ${patientData.length}`);
  console.log(`  Appointments: ${appointments.length + yesterdayAppts.length + tomorrowAppts.length}`);
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error(e);
    db.$disconnect();
    process.exit(1);
  });
