# ClinicRemind

A **WhatsApp-based appointment reminder system** for medical clinics, built with Next.js 14, TypeScript, and Prisma.

## Features

- **WhatsApp Reminders** — Automated messages sent directly to patients via WhatsApp
- **Appointment Management** — Full CRUD for appointments with calendar views
- **Dashboard Analytics** — No-show rates, reminder delivery stats, and patient metrics
- **Customizable Templates** — Personalize reminder messages with dynamic variables
- **Secure Authentication** — JWT-based sessions with NextAuth.js v5
- **Healthcare UI** — Teal/emerald color palette optimized for medical software

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS + shadcn/ui |
| ORM | Prisma 5 |
| Database | PostgreSQL |
| Auth | NextAuth.js v5 |
| Messaging | Twilio / WhatsApp Business API |

---

## Getting Started

### Prerequisites

- **Node.js** 18.17+ (`node -v`)
- **PostgreSQL** 14+ running locally or a managed service (e.g. Supabase, Railway, Neon)
- A **Twilio** account (or WhatsApp Business API access) for sending messages

### 1. Clone and install

```bash
git clone <repo-url>
cd clinicremind
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in every value:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Random secret (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL (e.g. `http://localhost:3000`) |
| `TWILIO_ACCOUNT_SID` | From [console.twilio.com](https://console.twilio.com) |
| `TWILIO_AUTH_TOKEN` | From Twilio Console |
| `TWILIO_WHATSAPP_FROM` | Twilio WhatsApp sandbox number |

### 3. Set up the database

```bash
# Generate the Prisma client
npm run db:generate

# Push the schema to your database (dev only)
npm run db:push

# Or run proper migrations
npm run db:migrate
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
clinicremind/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx          # Sign-in page
│   │   └── register/page.tsx       # Registration page
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Dashboard shell (sidebar + topbar)
│   │   ├── page.tsx                # Dashboard home
│   │   ├── appointments/page.tsx   # Appointments list & management
│   │   └── settings/page.tsx       # Clinic & reminder settings
│   ├── api/
│   │   └── auth/
│   │       ├── [...nextauth]/route.ts  # NextAuth.js handlers
│   │       └── register/route.ts       # Registration endpoint
│   ├── globals.css
│   ├── layout.tsx                  # Root layout (fonts, metadata)
│   └── page.tsx                    # Public landing page
├── components/
│   ├── auth/
│   │   ├── login-form.tsx
│   │   └── register-form.tsx
│   ├── dashboard/
│   │   ├── sidebar.tsx
│   │   └── top-bar.tsx
│   └── ui/                         # shadcn/ui primitives (add as needed)
├── lib/
│   ├── auth.ts                     # NextAuth.js configuration
│   ├── db.ts                       # Prisma singleton client
│   └── utils.ts                    # cn(), formatDate(), etc.
├── prisma/
│   └── schema.prisma               # Database schema
├── types/                          # Shared TypeScript types
├── middleware.ts                   # Route protection
├── tailwind.config.ts
├── next.config.js
└── .env.example
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:push` | Push schema changes (dev) |
| `npm run db:migrate` | Run migrations |
| `npm run db:studio` | Open Prisma Studio |

---

## Roadmap

- [ ] Patient management (create, edit, import CSV)
- [ ] WhatsApp webhook to handle patient replies (confirm / cancel)
- [ ] Multi-doctor support
- [ ] Calendar view with drag-and-drop
- [ ] Email reminders as fallback
- [ ] Multi-language template support
- [ ] Analytics dashboard with charts
- [ ] Billing & subscription management

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](LICENSE)
