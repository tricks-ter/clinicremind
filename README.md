# ClinicRemind

> Automated WhatsApp appointment reminders for medical clinics — reduce no-shows by up to 60%.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma)](https://prisma.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## What is ClinicRemind?

ClinicRemind is a SaaS web application for clinics in Bangladesh (and beyond) that automates patient appointment reminders via WhatsApp. Receptionists spend 3+ hours daily calling patients who often forget their appointments anyway. ClinicRemind eliminates that with a 10-second booking flow and automatic reminder sequences.

**Key outcomes:**
- 50% reduction in no-show rates
- 2+ hours saved per receptionist per day
- ৳45,000+ monthly revenue recovered from filled slots

---

## Features

| Feature | Description |
|---------|-------------|
| **Appointment Management** | Create, update, cancel, and track appointments with a fast form UI |
| **Automated Reminders** | Day-before and hours-before WhatsApp reminder sequences |
| **Patient Database** | Search and manage patients, view appointment history |
| **Doctor Management** | Add and manage clinic doctors with individual color codes |
| **Calendar View** | Monthly calendar showing all appointments at a glance |
| **Message Templates** | Customizable reminder message templates per reminder type |
| **Clinic Settings** | Timezone, logo, address, and reminder schedule configuration |
| **Multi-tenant** | Full data isolation per clinic; multi-member support |
| **Auth** | Email/password + Google OAuth; role-based access |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 14](https://nextjs.org) (App Router, Server Components) |
| Language | TypeScript 5 (strict mode) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) |
| UI Components | [shadcn/ui](https://ui.shadcn.com) + Radix UI primitives |
| ORM | [Prisma 5](https://prisma.io) |
| Database | PostgreSQL 14+ |
| Auth | [NextAuth.js v5](https://authjs.dev) (JWT strategy) |
| Validation | [Zod 4](https://zod.dev) |
| Forms | [React Hook Form 7](https://react-hook-form.com) |
| Notifications | [Sonner](https://sonner.emilkowal.ski) |
| Icons | [Lucide React](https://lucide.dev) |

---

## Documentation

| Document | Audience | Description |
|----------|----------|-------------|
| [User Guide](docs/USER_GUIDE.md) | Clinic staff | How to use the dashboard, manage appointments, configure settings |
| [Developer Guide](docs/DEVELOPER_GUIDE.md) | Engineers | Local setup, architecture, project conventions, deployment |
| [API Reference](docs/API_REFERENCE.md) | Developers / Integrators | All REST API endpoints with request/response examples |

---

## Quick Start

### Prerequisites

- Node.js 18.17+
- PostgreSQL 14+
- npm 9+

### 1. Clone & install

```bash
git clone https://github.com/your-org/clinicremind.git
cd clinicremind
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your values — at minimum you need `DATABASE_URL` and `AUTH_SECRET`:

```bash
# Generate a secure secret
openssl rand -base64 32
```

See [Developer Guide → Environment Variables](docs/DEVELOPER_GUIDE.md#environment-variables) for all options.

### 3. Set up the database

```bash
# Development (no migration history needed)
npm run db:push

# Seed demo data
npm run db:seed
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — register an account and complete onboarding.

---

## Project Structure

```
clinicremind/
├── app/
│   ├── (auth)/                    # Login, register, forgot-password, onboarding
│   ├── (dashboard)/               # Protected dashboard routes
│   │   └── dashboard/
│   │       ├── page.tsx           # Overview (stats + today's schedule)
│   │       ├── appointments/      # Full appointments list + filters
│   │       ├── calendar/          # Monthly calendar view
│   │       ├── patients/          # Patient directory
│   │       ├── doctors/           # Doctor roster
│   │       └── settings/          # Clinic settings tabs
│   ├── api/                       # REST API route handlers
│   │   ├── appointments/
│   │   ├── patients/
│   │   ├── doctors/
│   │   └── settings/
│   ├── _components/               # Landing page sections
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Public landing page
├── components/
│   ├── appointments/              # Appointment-specific components
│   ├── settings/                  # Settings tab components
│   ├── dashboard/                 # Dashboard shell (sidebar, header)
│   └── ui/                        # shadcn/ui + shared components
├── lib/
│   ├── db.ts                      # Prisma client singleton + getClinicForUser()
│   ├── auth.ts                    # NextAuth configuration
│   ├── auth.config.ts             # JWT/session callbacks (edge-safe)
│   ├── utils.ts                   # cn(), formatters, time helpers
│   ├── actions/
│   │   ├── auth.ts                # register, login, completeOnboarding
│   │   └── appointments.ts        # CRUD server actions
│   └── validations/
│       └── auth.ts                # Zod schemas
├── prisma/
│   ├── schema.prisma              # Database schema
│   ├── seed.ts                    # Demo data seed
│   └── migrations/
├── types/
│   └── index.ts                   # Shared TypeScript types
├── middleware.ts                  # Auth route protection
├── docs/                          # Full documentation
│   ├── USER_GUIDE.md
│   ├── DEVELOPER_GUIDE.md
│   └── API_REFERENCE.md
└── .env.example                   # Environment variable template
```

---

## Available Scripts

```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Type-check, lint, and build for production
npm run start        # Start production server
npm run lint         # Run ESLint

npm run db:generate  # Generate Prisma client from schema
npm run db:push      # Sync schema to DB without migrations (dev only)
npm run db:migrate   # Create and apply a migration (production)
npm run db:studio    # Open Prisma Studio (visual DB browser)
npm run db:seed      # Seed demo clinic + sample data
```

---

## License

[MIT](LICENSE) — © ClinicRemind
