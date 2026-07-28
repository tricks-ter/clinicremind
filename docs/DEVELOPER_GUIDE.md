# ClinicRemind — Developer Guide

> Setup instructions, architecture overview, project conventions, and deployment guide for engineers working on ClinicRemind.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Local Development Setup](#2-local-development-setup)
3. [Environment Variables](#3-environment-variables)
4. [Database Setup](#4-database-setup)
5. [Project Architecture](#5-project-architecture)
   - [Directory Structure](#51-directory-structure)
   - [Routing and Layouts](#52-routing-and-layouts)
   - [Data Layer](#53-data-layer)
   - [Authentication](#54-authentication)
   - [Server Actions vs API Routes](#55-server-actions-vs-api-routes)
6. [Data Models](#6-data-models)
7. [Code Conventions](#7-code-conventions)
8. [Adding Features](#8-adding-features)
9. [Testing](#9-testing)
10. [Deployment](#10-deployment)
11. [Troubleshooting](#11-troubleshooting)

---

## 1. Prerequisites

| Tool | Minimum Version | Notes |
|------|----------------|-------|
| Node.js | 18.17 | LTS recommended |
| npm | 9.0 | Ships with Node 18 |
| PostgreSQL | 14 | Local or Docker |
| Git | 2.x | |

Optional but recommended:
- [Prisma VS Code extension](https://marketplace.visualstudio.com/items?itemName=Prisma.prisma) — schema syntax highlighting and formatting
- [ESLint VS Code extension](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) — inline lint errors

---

## 2. Local Development Setup

```bash
# 1. Clone
git clone https://github.com/your-org/clinicremind.git
cd clinicremind

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.example .env
# Edit .env with your values (see Section 3)

# 4. Generate Prisma client
npm run db:generate

# 5. Push schema to your local database
npm run db:push

# 6. Seed demo data (optional but recommended)
npm run db:seed

# 7. Start the dev server
npm run dev
```

The app is now running at [http://localhost:3000](http://localhost:3000).

Register a new account at `/register` and complete the onboarding wizard to create a clinic.

---

## 3. Environment Variables

Copy `.env.example` to `.env` and fill in each value:

### Required

| Variable | Example | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `postgresql://user:pass@localhost:5432/clinicremind` | PostgreSQL connection string |
| `AUTH_SECRET` | `<32 random bytes>` | NextAuth.js signing secret. Generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `http://localhost:3000` | Full URL of the app (no trailing slash) |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Same as above — exposed to the browser |

### Optional — OAuth providers

| Variable | Description |
|----------|-------------|
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |

To set up Google OAuth:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project → APIs & Services → Credentials → OAuth 2.0 Client ID
3. Add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI
4. Copy the client ID and secret into `.env`

### Optional — WhatsApp via Twilio

| Variable | Description |
|----------|-------------|
| `TWILIO_ACCOUNT_SID` | Twilio Account SID from [console.twilio.com](https://console.twilio.com) |
| `TWILIO_AUTH_TOKEN` | Twilio Auth Token |
| `TWILIO_PHONE_NUMBER` | Twilio WhatsApp number (e.g. `whatsapp:+14155238886` for sandbox) |
| `WHATSAPP_MODE` | `"demo"` (log only, no real sends) or `"live"` (real API calls) |
| `CRON_SECRET` | Random secret to authenticate the `/api/cron/reminders` endpoint. Generate with `openssl rand -hex 32` |

**Twilio WhatsApp setup:**
1. Create a [Twilio account](https://twilio.com)
2. Enable the WhatsApp Sandbox under Messaging → Try it out → Send a WhatsApp message
3. Set `TWILIO_PHONE_NUMBER=whatsapp:+14155238886` for sandbox
4. Set your webhook URL in the Twilio Console: `https://your-domain.com/api/webhooks/whatsapp`
5. For production, apply for a WhatsApp Business number through Twilio

**Cron job setup (Vercel):**
- The `vercel.json` cron runs `GET /api/cron/reminders` every 15 minutes automatically
- The endpoint requires `x-cron-secret: <CRON_SECRET>` header
- On Vercel, add `CRON_SECRET` as an environment variable and Vercel injects it automatically via the built-in cron

### Optional — Email (password reset)

| Variable | Description |
|----------|-------------|
| `EMAIL_SERVER_HOST` | SMTP server hostname |
| `EMAIL_SERVER_PORT` | SMTP port (usually 587) |
| `EMAIL_SERVER_USER` | SMTP username |
| `EMAIL_SERVER_PASSWORD` | SMTP password |
| `EMAIL_FROM` | Sender address (e.g., `noreply@clinicremind.com`) |

---

## 4. Database Setup

### Schema

The Prisma schema lives at `prisma/schema.prisma`. It targets PostgreSQL.

```bash
# Apply schema changes during development (no migration file created)
npm run db:push

# Create a named migration (required for production deployments)
npm run db:migrate

# Open Prisma Studio (visual DB browser at http://localhost:5555)
npm run db:studio
```

### Seed data

`prisma/seed.ts` creates a demo clinic with ID `clinic-demo` and sample appointments. Run it with:

```bash
npm run db:seed
```

> The seed is idempotent — running it multiple times does not create duplicate records.

### Running migrations in production

```bash
# During CI/CD or container startup
npx prisma migrate deploy
```

---

## 5. Project Architecture

### 5.1 Directory Structure

```
app/                   Next.js App Router pages and API routes
  (auth)/              Route group — auth pages (no shared layout from dashboard)
  (dashboard)/         Route group — all dashboard routes behind auth middleware
  _components/         Landing page sections (not part of the route tree)
  api/                 REST API route handlers
  globals.css          Tailwind base + custom CSS variables
  layout.tsx           Root layout (fonts, Toaster)
  page.tsx             Public landing page

components/
  appointments/        Appointment-specific components (table, modal, panel, etc.)
  dashboard/           Dashboard shell (sidebar, header)
  settings/            Settings tab components
  ui/                  shadcn/ui primitives + shared atoms (StatusBadge, etc.)

lib/
  db.ts                PrismaClient singleton + getClinicForUser() helper
  auth.ts              NextAuth.js full config (providers, adapter)
  auth.config.ts       JWT/session callbacks (edge-safe, no Node.js APIs)
  utils.ts             Pure utilities: cn(), formatters, time helpers, slugify
  actions/
    auth.ts            Server actions: register, login, completeOnboarding
    appointments.ts    Server actions: CRUD for appointments/patients
  validations/
    auth.ts            Zod schemas for login and registration forms

middleware.ts          Edge middleware: route protection + onboarding redirect
types/index.ts         Shared TypeScript unions, interfaces, re-exports
prisma/
  schema.prisma        Database schema (single source of truth)
  seed.ts              Demo data seeder
```

### 5.2 Routing and Layouts

Next.js App Router uses **route groups** (parenthesized folder names) to share layouts without affecting the URL path:

| Path | Route group | Layout |
|------|-------------|--------|
| `/login`, `/register`, etc. | `(auth)` | `app/(auth)/layout.tsx` — teal gradient, ClinicRemind header |
| `/dashboard`, `/dashboard/**` | `(dashboard)` | `app/(dashboard)/layout.tsx` → `DashboardShell` (sidebar + topbar) |
| `/` | (root) | `app/layout.tsx` — bare root layout |

**Middleware** (`middleware.ts`) runs on every request (except static assets) and enforces:
- Unauthenticated users accessing `/dashboard/**` → redirect to `/login`
- Authenticated users with `onboardingCompleted = false` accessing `/dashboard/**` → redirect to `/onboarding`
- Authenticated users accessing auth routes (`/login`, `/register`) → redirect to `/dashboard`

### 5.3 Data Layer

All database access goes through the `db` singleton from `lib/db.ts`:

```ts
import { db } from "@/lib/db";

// Usage
const user = await db.user.findUnique({ where: { email } });
```

The file also exports `getClinicForUser(userId: string)` — a shared helper used across all routes to resolve the authenticated user's clinic:

```ts
import { db, getClinicForUser } from "@/lib/db";

const clinic = await getClinicForUser(session.user.id);
if (!clinic) return notFound();
```

**Never** import from `@/lib/prisma` or `@/lib/db/prisma` (legacy shims deleted).

### 5.4 Authentication

Authentication uses **NextAuth.js v5** (beta) with:
- **JWT strategy** (no server-side session store)
- **PrismaAdapter** for storing OAuth accounts, sessions, and verification tokens
- **Credentials provider** for email/password login (bcrypt)
- **Google provider** for OAuth

The JWT carries `id`, `role`, `clinicName`, and `onboardingCompleted` for the middleware and session callbacks to use.

**Two config files** (required for edge compatibility):

| File | Purpose |
|------|---------|
| `lib/auth.config.ts` | Edge-safe: JWT/session callbacks, page routes, strategy. No Node.js APIs. |
| `lib/auth.ts` | Full server config: providers, PrismaAdapter, bcrypt. Not used in middleware. |

`middleware.ts` uses the edge-safe config to avoid importing bcrypt at the edge.

**Calling `auth()` on the server:**

```ts
import { auth } from "@/lib/auth";

// In a Server Component or Route Handler
const session = await auth();
if (!session?.user?.id) redirect("/login");
```

**Extending the session type** (declared in `lib/auth.ts`):

```ts
declare module "next-auth" {
  interface User {
    role?: string;
    clinicName?: string | null;
    onboardingCompleted?: boolean;
  }
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: string;
      clinicName?: string | null;
      onboardingCompleted?: boolean;
    };
  }
}
```

### 5.5 Server Actions vs API Routes

The project uses **both** patterns:

| Pattern | When to use | Location |
|---------|-------------|----------|
| **Server Actions** | Called directly from Server Components (RSC) or triggered by form submission | `lib/actions/` |
| **API Routes** | Called from Client Components via `fetch()` | `app/api/` |

**Server Actions** (e.g., `getAppointments`, `createAppointment`) are used in page components that run on the server. They automatically resolve the authenticated user's clinic via `resolveClinicId()`.

**API Routes** are used in client components (e.g., `DashboardHomeClient`, `AppointmentsListClient`) that need to re-fetch data after user interactions without a full page reload. They call `auth()` directly from the route handler.

---

## 6. Data Models

> Full schema: `prisma/schema.prisma`

### Core models

```
User
 └── ClinicMember (many-to-many junction)
      └── Clinic
           ├── Doctor
           ├── Patient
           │    └── Appointment
           │         └── Reminder
           ├── MessageTemplate
           ├── ReminderSettings
           ├── WhatsAppConfig
           └── ReminderConfig
```

### Key fields

**Appointment**

| Field | Type | Notes |
|-------|------|-------|
| `status` | `AppointmentStatus` enum | PENDING / SCHEDULED / CONFIRMED / COMPLETED / CANCELLED / NO_SHOW |
| `deletedAt` | `DateTime?` | Soft delete — set instead of hard-deleting |
| `cancellationReason` | `String?` | Optional reason when status = CANCELLED |
| `doctorName` | `String?` | Denormalized for display without join |

**Appointment statuses — valid transitions:**

```
PENDING ──→ CONFIRMED ──→ COMPLETED
   │              │
   └──→ CANCELLED └──→ NO_SHOW
```

**ClinicMember roles:** `OWNER` · `ADMIN` · `STAFF`

---

## 7. Code Conventions

### TypeScript

- **Strict mode** enabled (`"strict": true` in `tsconfig.json`)
- All files use `.ts` or `.tsx` extensions
- Types are defined in `types/index.ts` for shared types, or co-located for component-specific types

### Naming

| Entity | Convention | Example |
|--------|------------|---------|
| React components | PascalCase | `AppointmentTable`, `DoctorModal` |
| Functions | camelCase | `getClinicForUser`, `formatDate` |
| Constants | SCREAMING_SNAKE | `DEMO_CLINIC_ID` |
| Files (routes) | kebab-case | `dashboard-shell.tsx` |
| Files (components) | PascalCase | `AppointmentTable.tsx` |
| CSS classes | kebab-case (Tailwind) | `bg-teal-600` |

### Imports — enforced order

1. React / Next.js
2. Third-party libraries
3. `@/lib/*` and `@/types`
4. `@/components/*`
5. Relative imports (`./`)

### Prisma

Always import `db` from `@/lib/db`:

```ts
// ✅ Correct
import { db } from "@/lib/db";

// ❌ Do not use
import { prisma } from "@/lib/prisma"; // deleted
```

When accessing the clinic in an API route:

```ts
import { auth } from "@/lib/auth";
import { db, getClinicForUser } from "@/lib/db";

const session = await auth();
if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

const clinic = await getClinicForUser(session.user.id);
if (!clinic) return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
```

### API Route patterns

All route handlers follow this consistent pattern:

```ts
export async function GET(request: NextRequest) {
  try {
    // 1. Authenticate
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Resolve clinic
    const clinic = await getClinicForUser(session.user.id);
    if (!clinic) {
      return NextResponse.json({ error: "Clinic not found" }, { status: 404 });
    }

    // 3. Business logic
    const data = await db.someModel.findMany({ where: { clinicId: clinic.id } });

    // 4. Return
    return NextResponse.json(data);
  } catch (error) {
    console.error("GET /api/route error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
```

### Dynamic route params

Use the `Promise<{ id: string }>` pattern (forward-compatible with Next.js 15):

```ts
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  // ...
}
```

### React Components

- Client components must declare `"use client"` as the very first line
- Server actions must declare `"use server"` as the very first line
- Never import server-only code in client components

### Forms

Use React Hook Form + Zod for all forms:

```ts
const schema = z.object({ email: z.string().email(), ... });
type FormData = z.infer<typeof schema>;

const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
  resolver: zodResolver(schema),
});
```

---

## 8. Adding Features

### Adding a new API endpoint

1. Create `app/api/<resource>/route.ts`
2. Follow the auth → clinic → logic → return pattern (see Section 7)
3. Use `db` from `@/lib/db`
4. Add `export const dynamic = "force-dynamic"` if the route uses request headers

### Adding a new dashboard page

1. Create `app/(dashboard)/dashboard/<page>/page.tsx`
2. Export `export const dynamic = "force-dynamic"` for data-fetching pages
3. Call `auth()` to get the session (layout already handles auth redirect)
4. Add the route to `NAV_ITEMS` in `components/dashboard/dashboard-shell.tsx`

### Adding a Prisma model

1. Add the model to `prisma/schema.prisma`
2. Run `npm run db:migrate` (creates a migration file)
3. Run `npm run db:generate` (regenerates the Prisma client)
4. Add any new type unions to `types/index.ts`

### Adding a new setting tab

1. Create `components/settings/<TabName>Tab.tsx` with `"use client"`
2. Add the tab trigger and content to `app/(dashboard)/dashboard/settings/page.tsx`
3. Add the tab value to the `VALID_TABS` array in settings/page.tsx

---

## 9. Testing

> The project does not yet have automated tests. The recommended approach for contributors:

### Manual testing checklist

Before submitting a PR, verify:

- [ ] `npm run build` exits 0
- [ ] `npx tsc --noEmit` exits 0
- [ ] `npm run lint` exits 0
- [ ] Registration → Onboarding → Dashboard flow works end-to-end
- [ ] Creating an appointment works (existing patient and new patient paths)
- [ ] Quick confirm and cancel work
- [ ] All settings tabs save correctly

### Type checking

```bash
npx tsc --noEmit
```

### Linting

```bash
npm run lint
```

---

## 10. Deployment

### Environment preparation

1. Provision a PostgreSQL database (PlanetScale, Supabase, Neon, or self-hosted)
2. Set all required environment variables on the platform
3. Generate `AUTH_SECRET` with `openssl rand -base64 32`
4. Set `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL` to your production domain

### Vercel (recommended)

1. Import the GitHub repo in Vercel
2. Set all env vars in Project → Settings → Environment Variables
3. Set the build command to `prisma generate && next build`
4. Deploy — Vercel auto-runs the build command on every push to `main`

For the first deployment or after schema changes, run migrations in the Vercel build step or via a one-off script:

```bash
npx prisma migrate deploy
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma
EXPOSE 3000
CMD ["npm", "start"]
```

### Database migrations in CI/CD

```bash
# Run before starting the app
npx prisma migrate deploy
npm start
```

---

## 11. Troubleshooting

### `PrismaClientKnownRequestError` — Unknown field `cancelledAt`

This was a bug that has been fixed. If you see it after pulling, regenerate the Prisma client:

```bash
npm run db:generate
```

### `Error: Cannot find module '@prisma/client'`

```bash
npm run db:generate
```

### `Error: NEXTAUTH_URL is not set`

Set `NEXTAUTH_URL=http://localhost:3000` in your `.env` file.

### `Dynamic server usage` warnings in the build output

These are **expected informational messages** for API routes that use request headers (required for auth). They appear as warnings, not errors, and do not affect functionality.

### Prisma Studio shows empty tables

Run the seed script: `npm run db:seed`

### Google OAuth `redirect_uri_mismatch`

Add `http://localhost:3000/api/auth/callback/google` to your OAuth app's authorized redirect URIs in Google Cloud Console.

### The onboarding page keeps reappearing

The middleware redirects to `/onboarding` until `onboardingCompleted = true` in the database. Complete all four onboarding steps and click **Go to Dashboard** to persist the flag.

---

*Questions? Open an issue on GitHub or contact the team.*
