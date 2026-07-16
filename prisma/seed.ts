import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../app/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // Create clinic
  const clinic = await prisma.clinic.upsert({
    where: { id: "clinic-1" },
    update: {},
    create: {
      id: "clinic-1",
      name: "Smile Dental Clinic",
      phone: "+880 1711-234567",
      address: "123 Gulshan Avenue, Dhaka 1212",
    },
  });

  // Create doctors
  const doctor1 = await prisma.doctor.upsert({
    where: { id: "doctor-1" },
    update: {},
    create: {
      id: "doctor-1",
      name: "Dr. Sharma",
      specialty: "General Dentistry",
      phone: "+880 1711-111111",
      email: "sharma@smiledental.com",
      clinicId: clinic.id,
    },
  });

  const doctor2 = await prisma.doctor.upsert({
    where: { id: "doctor-2" },
    update: {},
    create: {
      id: "doctor-2",
      name: "Dr. Rahman",
      specialty: "Orthodontics",
      phone: "+880 1711-222222",
      email: "rahman@smiledental.com",
      clinicId: clinic.id,
    },
  });

  const doctor3 = await prisma.doctor.upsert({
    where: { id: "doctor-3" },
    update: {},
    create: {
      id: "doctor-3",
      name: "Dr. Karim",
      specialty: "Oral Surgery",
      phone: "+880 1711-333333",
      email: "karim@smiledental.com",
      clinicId: clinic.id,
    },
  });

  // Create patients
  const patients = await Promise.all([
    prisma.patient.upsert({
      where: { phone: "+8801711400001" },
      update: {},
      create: {
        name: "Ravi Kumar",
        phone: "+8801711400001",
        email: "ravi@example.com",
      },
    }),
    prisma.patient.upsert({
      where: { phone: "+8801711400002" },
      update: {},
      create: {
        name: "Priya Singh",
        phone: "+8801711400002",
        email: "priya@example.com",
      },
    }),
    prisma.patient.upsert({
      where: { phone: "+8801711400003" },
      update: {},
      create: {
        name: "Aman Hossain",
        phone: "+8801711400003",
      },
    }),
    prisma.patient.upsert({
      where: { phone: "+8801711400004" },
      update: {},
      create: {
        name: "Fatima Begum",
        phone: "+8801711400004",
        email: "fatima@example.com",
      },
    }),
    prisma.patient.upsert({
      where: { phone: "+8801711400005" },
      update: {},
      create: {
        name: "Kamal Uddin",
        phone: "+8801711400005",
      },
    }),
    prisma.patient.upsert({
      where: { phone: "+8801711400006" },
      update: {},
      create: {
        name: "Nasrin Akter",
        phone: "+8801711400006",
        email: "nasrin@example.com",
      },
    }),
  ]);

  // Create today's appointments
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  const timeSlots = [
    { hour: 9, min: 0 },
    { hour: 9, min: 30 },
    { hour: 10, min: 0 },
    { hour: 11, min: 0 },
    { hour: 11, min: 30 },
    { hour: 14, min: 0 },
    { hour: 14, min: 30 },
    { hour: 15, min: 0 },
  ];

  const treatments = [
    "Root Canal",
    "Teeth Cleaning",
    "Cavity Filling",
    "Tooth Extraction",
    "Braces Adjustment",
    "Teeth Whitening",
    "Crown Placement",
    "X-Ray & Checkup",
  ];

  const statuses = [
    "CONFIRMED",
    "CONFIRMED",
    "PENDING",
    "CONFIRMED",
    "PENDING",
    "CANCELLED",
    "CONFIRMED",
    "PENDING",
  ] as const;

  const doctors = [doctor1, doctor2, doctor3, doctor1, doctor2, doctor3, doctor1, doctor2];

  for (let i = 0; i < timeSlots.length; i++) {
    const slot = timeSlots[i];
    const apptDate = new Date(todayStr);
    apptDate.setHours(slot.hour, slot.min, 0, 0);

    await prisma.appointment.upsert({
      where: { id: `appt-today-${i}` },
      update: { date: apptDate },
      create: {
        id: `appt-today-${i}`,
        patientId: patients[i % patients.length].id,
        doctorId: doctors[i].id,
        clinicId: clinic.id,
        date: apptDate,
        duration: [30, 45, 30, 60, 15, 30, 45, 30][i],
        treatment: treatments[i],
        status: statuses[i],
        notes: i % 3 === 0 ? "Patient requested morning slot" : undefined,
      },
    });
  }

  // Add some yesterday & tomorrow appointments too
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  for (let i = 0; i < 4; i++) {
    const yDate = new Date(yesterdayStr);
    yDate.setHours(10 + i, 0, 0, 0);
    await prisma.appointment.upsert({
      where: { id: `appt-yesterday-${i}` },
      update: { date: yDate },
      create: {
        id: `appt-yesterday-${i}`,
        patientId: patients[i % patients.length].id,
        doctorId: doctors[i].id,
        clinicId: clinic.id,
        date: yDate,
        duration: 30,
        treatment: treatments[(i + 3) % treatments.length],
        status: i === 3 ? "NO_SHOW" : "COMPLETED",
      },
    });

    const tDate = new Date(tomorrowStr);
    tDate.setHours(10 + i, 0, 0, 0);
    await prisma.appointment.upsert({
      where: { id: `appt-tomorrow-${i}` },
      update: { date: tDate },
      create: {
        id: `appt-tomorrow-${i}`,
        patientId: patients[(i + 2) % patients.length].id,
        doctorId: doctors[(i + 1) % 3].id,
        clinicId: clinic.id,
        date: tDate,
        duration: 45,
        treatment: treatments[(i + 1) % treatments.length],
        status: "PENDING",
      },
    });
  }

  console.log("✅ Seed complete!");
  console.log(`  Clinic: ${clinic.name}`);
  console.log(`  Doctors: ${doctor1.name}, ${doctor2.name}, ${doctor3.name}`);
  console.log(`  Patients: ${patients.length}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
