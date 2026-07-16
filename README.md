# ClinicRemind

A WhatsApp-based appointment reminder system for medical clinics. Reduce no-shows by up to 60% with automated reminders sent directly via WhatsApp.

## Features

- **WhatsApp Reminders** — Automated appointment reminders via WhatsApp Business API
- **Smart Scheduling** — Manage all clinic appointments in one dashboard
- **Automated Sequences** — 48h, 24h, and 2h reminder sequences per appointment
- **Patient Management** — Full patient database with contact and appointment history
- **Delivery Tracking** — Real-time message delivery and read receipt tracking
- **Multi-clinic** — Support for multiple clinics and team members per account

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 14](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com) |
| Components | [shadcn/ui](https://ui.shadcn.com) + Radix UI |
| ORM | [Prisma](https://prisma.io) |
| Database | PostgreSQL |
| Auth | [NextAuth.js v5](https://authjs.dev) |
| Icons | [Lucide React](https://lucide.dev) |

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- PostgreSQL 14+
- A [WhatsApp Business](https://business.whatsapp.com) account (for messaging features)

### 1. Clone and install dependencies

```bash
git clone https://github.com/your-org/clinicremind.git
cd clinicremind
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in the required values:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | Random 32-byte secret (run `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL (`http://localhost:3000` in development) |
| `WHATSAPP_ACCESS_TOKEN` | WhatsApp Business API access token |
| `WHATSAPP_PHONE_NUMBER_ID` | WhatsApp Business phone number ID |

### 3. Set up the database

```bash
# Push schema to the database (development)
npm run db:push

# Or run migrations (production)
npm run db:migrate
```

### 4. Generate Prisma client

```bash
npm run db:generate
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
clinicremind/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx          # Login page
│   │   └── register/page.tsx       # Registration page
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Dashboard shell (sidebar + topbar)
│   │   ├── page.tsx                # Dashboard overview
│   │   ├── appointments/page.tsx   # Appointments management
│   │   └── settings/page.tsx       # Clinic settings
│   ├── globals.css                 # Global styles + Tailwind directives
│   ├── layout.tsx                  # Root layout with metadata
│   └── page.tsx                    # Marketing landing page
├── components/
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── auth.ts                     # NextAuth.js configuration
│   ├── db.ts                       # Prisma client singleton
│   └── utils.ts                    # Utility functions (cn, etc.)
├── prisma/
│   └── schema.prisma               # Database schema
├── types/
│   └── index.ts                    # Shared TypeScript types
├── .env.example                    # Environment variable template
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Database Schema

The Prisma schema includes:

- **User** — Auth users (NextAuth compatible)
- **Account / Session / VerificationToken** — NextAuth adapter tables
- **Clinic** — Clinic profile and settings
- **ClinicMember** — User ↔ Clinic membership with roles (OWNER / ADMIN / STAFF)
- **Patient** — Patient records per clinic
- **Appointment** — Appointments linked to patients
- **Reminder** — Individual reminder messages with delivery tracking
- **WhatsAppConfig** — Per-clinic WhatsApp Business API credentials
- **ReminderConfig** — Per-clinic reminder timing and message templates

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema changes (dev, no migration)
npm run db:migrate   # Run migrations (production)
npm run db:studio    # Open Prisma Studio
```

## WhatsApp Business Setup

1. Create a [Meta Developer account](https://developers.facebook.com)
2. Create a new app and add the **WhatsApp Business** product
3. Get your **Phone Number ID** and **Access Token**
4. Configure your webhook URL: `https://your-domain.com/api/webhooks/whatsapp`
5. Add your credentials to `.env`

## Color Palette

| Token | Value | Use |
|---|---|---|
| Primary | `#0D9488` (teal-600) | Buttons, links, focus rings |
| Secondary | `#10B981` (emerald-500) | Success states, confirmed status |
| Accent | `#F0FDFA` (teal-50) | Backgrounds, hover states |
| Background | `#FFFFFF` | Page backgrounds |
| Text | `#1E293B` (slate-800) | Body text |

## License

MIT
