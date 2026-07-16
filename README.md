# ClinicRemind

A complete dental clinic appointment management system built with Next.js 16, Prisma 7, and Tailwind CSS.

## Features

- **Dashboard** — Today's stats (total, confirmed, pending, cancelled), full appointment schedule table, quick actions
- **Appointments List** — Filter by date range, doctor, status, search by patient; pagination (10/25/50 per page)
- **Create Appointment** — Search existing patients or add new patient, select doctor/date/time/duration, treatment notes
- **Appointment Detail** — Slide-over panel with full info, reminder history, one-click status changes
- **Mobile Optimized** — Cards on small screens, floating action button, 44px touch targets, bottom-sheet modals

## Tech Stack

- **Framework**: Next.js 16 (App Router, Server Components)
- **Database**: SQLite via Prisma 7 + `@prisma/adapter-better-sqlite3`
- **Styling**: Tailwind CSS v4
- **Forms**: React Hook Form + Zod
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Set up database
npx prisma migrate dev

# Generate Prisma Client
npx prisma generate

# Seed demo data
npm run seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  (dashboard)/          # Dashboard route group
    page.tsx            # Dashboard home (/)
    DashboardClient.tsx # Interactive dashboard
    appointments/
      page.tsx          # Appointments list (/appointments)
      AppointmentsClient.tsx
  api/
    appointments/       # GET + POST
    appointments/[id]/  # GET + PUT + DELETE
    appointments/[id]/status/  # PATCH status
    doctors/            # GET doctors list
    clinics/            # GET clinics list
    patients/           # GET search + POST create
components/
  appointments/
    AppointmentTable.tsx   # Desktop table + mobile cards
    AppointmentCard.tsx    # Mobile card view
    CreateAppointmentModal.tsx  # New appointment form
    AppointmentDetailPanel.tsx  # Slide-over detail view
    CancelModal.tsx        # Cancel with reason
  ui/
    StatusBadge.tsx        # Pill-shaped status badges
    Toast.tsx              # Toast notifications
lib/
  actions/appointments.ts  # Server actions
  db/prisma.ts             # Prisma singleton
  utils.ts                 # Utility functions
prisma/
  schema.prisma            # Database schema
  seed.ts                  # Demo data seeder
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/appointments` | List with filters |
| POST | `/api/appointments` | Create appointment |
| GET | `/api/appointments/:id` | Get single appointment |
| PUT | `/api/appointments/:id` | Update appointment |
| DELETE | `/api/appointments/:id` | Soft delete |
| PATCH | `/api/appointments/:id/status` | Update status |
| GET | `/api/patients?q=` | Search patients |
| POST | `/api/patients` | Create patient |
| GET | `/api/doctors` | List doctors |
| GET | `/api/clinics` | List clinics |
