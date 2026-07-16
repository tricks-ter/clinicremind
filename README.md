# ClinicRemind

A patient appointment reminder system for clinics, built with Next.js 16, NextAuth.js v5, and Prisma.

## Features

- **Authentication** — Email/password + Google OAuth (NextAuth.js v5)
- **Role-based access** — JWT-based sessions with clinic admin roles
- **Onboarding wizard** — 4-step setup for new clinics
- **Dashboard** — Appointment management, patient tracking, doctor management
- **SMS Reminders** — Automated patient appointment reminders
- **Mobile-first UI** — Responsive design with collapsible sidebar
- **Healthcare theme** — Teal/emerald color scheme

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router + Turbopack)
- [NextAuth.js v5](https://authjs.dev) (Auth.js beta)
- [Prisma ORM v5](https://www.prisma.io) + SQLite (dev) / PostgreSQL (prod)
- [shadcn/ui](https://ui.shadcn.com) components (Base UI based)
- [Tailwind CSS v4](https://tailwindcss.com)
- [React Hook Form](https://react-hook-form.com) + [Zod v4](https://zod.dev)
- [Sonner](https://sonner.emilkowal.ski) toast notifications

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="file:./prisma/dev.db"
AUTH_SECRET="run-npx-auth-secret-to-generate"

# Optional: Google OAuth
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"
```

Generate `AUTH_SECRET`:
```bash
npx auth secret
```

### 3. Initialize the database

```bash
npx prisma migrate dev --name init
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── (auth)/
│   ├── login/          # Login page
│   ├── register/       # Registration page
│   ├── onboarding/     # 4-step onboarding wizard
│   └── forgot-password/
├── (dashboard)/
│   └── dashboard/
│       ├── page.tsx    # Dashboard overview
│       ├── appointments/
│       ├── calendar/
│       ├── patients/
│       ├── doctors/
│       └── settings/
└── api/auth/[...nextauth]/

components/
├── dashboard/
│   └── dashboard-shell.tsx  # Sidebar + header layout
└── ui/                      # shadcn/ui components

lib/
├── auth.ts              # NextAuth configuration
├── prisma.ts            # Prisma client singleton
├── actions/auth.ts      # Server actions
└── validations/auth.ts  # Zod schemas

prisma/
└── schema.prisma        # Database schema

proxy.ts                 # Route protection (Next.js 16 Proxy)
```

## Auth Routes

| Route | Access |
|-------|--------|
| `/` | Public |
| `/login` | Public (redirects if logged in) |
| `/register` | Public (redirects if logged in) |
| `/onboarding` | Authenticated (pre-onboarding) |
| `/dashboard/*` | Authenticated + onboarding complete |

## Deployment

For production, update `DATABASE_URL` to a PostgreSQL connection string and run:

```bash
npx prisma migrate deploy
npm run build
npm start
```
