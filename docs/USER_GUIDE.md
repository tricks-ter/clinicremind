# ClinicRemind — User Guide

> This guide is written for clinic receptionists, managers, and doctors using the ClinicRemind dashboard.

---

## Table of Contents

1. [Getting Started](#1-getting-started)
   - [Creating an Account](#11-creating-an-account)
   - [Onboarding Wizard](#12-onboarding-wizard)
   - [Signing In](#13-signing-in)
2. [Dashboard Overview](#2-dashboard-overview)
3. [Appointments](#3-appointments)
   - [Viewing Appointments](#31-viewing-appointments)
   - [Creating an Appointment](#32-creating-an-appointment)
   - [Updating Appointment Status](#33-updating-appointment-status)
   - [Cancelling an Appointment](#34-cancelling-an-appointment)
   - [Searching and Filtering](#35-searching-and-filtering)
4. [Calendar View](#4-calendar-view)
5. [Patients](#5-patients)
6. [Doctors](#6-doctors)
7. [Settings](#7-settings)
   - [Reminder Schedule](#71-reminder-schedule)
   - [Message Templates](#72-message-templates)
   - [Managing Doctors](#73-managing-doctors)
   - [Clinic Profile](#74-clinic-profile)
8. [Automatic Reminder System](#8-automatic-reminder-system)
9. [Frequently Asked Questions](#9-frequently-asked-questions)

---

## 1. Getting Started

### 1.1 Creating an Account

1. Go to [clinicremind.com/register](https://clinicremind.com/register).
2. Fill in:
   - **Full Name** — your name as the account owner.
   - **Clinic Name** — your clinic's official name. This is shown in reminders.
   - **Email Address** — used for login and notifications.
   - **Phone Number** — your contact number.
   - **Password** — minimum 8 characters with at least one uppercase letter and one number.
3. Accept the Terms of Service and click **Create Account**.
4. You will be taken to the onboarding wizard automatically.

> **Alternative:** You can also sign in with a Google account using the **Continue with Google** button.

---

### 1.2 Onboarding Wizard

The onboarding wizard runs once after registration and sets up your clinic in four steps:

| Step | What happens |
|------|-------------|
| **1 — Add Doctor** | Enter your first doctor's name, specialty, and optional phone number. |
| **2 — Configure Reminders** | Choose when reminders are sent (24h before, 2h before) and what to include in the message. |
| **3 — Preview** | See exactly how a reminder message will look to your patients. |
| **4 — Done!** | Your clinic is created. Click **Go to Dashboard**. |

> The doctor and reminder preferences you set here can be changed any time in **Settings**.

---

### 1.3 Signing In

Go to [clinicremind.com/login](https://clinicremind.com/login), enter your email and password, and click **Sign In**.

If you forgot your password, click **Forgot password?** and enter your email. A reset link will be sent if an account with that email exists.

---

## 2. Dashboard Overview

After signing in you land on the **Overview** page at `/dashboard`.

```
┌──────────────────────────────────────────────────────────┐
│  Today's Appointments  │  Confirmed  │  Pending  │ Cancel│
│        12              │      7      │     4     │    1  │
├──────────────────────────────────────────────────────────┤
│  Today's Schedule                        [View All →]    │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 09:00  Ahmed Rahman     Dr. Karim   CONFIRMED  [✓]  │ │
│  │ 09:30  Fatema Begum     Dr. Karim   PENDING    [✓]  │ │
│  │ 10:00  ...                                          │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                          │
│  [+ New Appointment]  [Calendar View]  [Search Patients] │
└──────────────────────────────────────────────────────────┘
```

**Stat cards** at the top update automatically whenever you create or change an appointment.

**Quick actions** at the bottom of the page let you:
- Open the **New Appointment** form.
- Jump to the **Calendar View**.
- Jump to the **Appointments** list with search focused.

On mobile, a floating **+** button in the bottom-right corner opens the New Appointment form.

---

## 3. Appointments

### 3.1 Viewing Appointments

Navigate to **Appointments** in the left sidebar (or `/dashboard/appointments`).

The appointments list shows all appointments for the selected date range with these columns:

| Column | Description |
|--------|-------------|
| Time | Scheduled time of the appointment |
| Patient | Patient's full name and phone number |
| Doctor | Assigned doctor name |
| Treatment | Appointment title / treatment type |
| Status | Current status badge (color-coded) |
| Actions | Quick Confirm button; click a row to view details |

**Status colors:**

| Status | Color | Meaning |
|--------|-------|---------|
| PENDING | Yellow | Appointment created, reminder not yet sent |
| CONFIRMED | Green | Patient confirmed attendance |
| CANCELLED | Red (strikethrough) | Appointment was cancelled |
| COMPLETED | Grey | Appointment is done |
| NO_SHOW | Orange-Red | Patient did not show up |

---

### 3.2 Creating an Appointment

Click **New Appointment** (or the **+** FAB on mobile).

Fill in the form:

**Patient section:**
- **Existing patient** — Search by name or phone number. Start typing (2+ characters) to see matching patients.
- **New patient** — Switch to "New Patient" tab and enter first name, last name, and phone number. An optional email can be added.

**Appointment Details:**
- **Doctor** — Type the doctor's name manually or select from previous entries.
- **Date** — Pick a date (today or future).
- **Time** — Select from 15-minute slots between 9:00 AM and 8:00 PM.
- **Duration** — Choose 15, 30, 45, or 60 minutes.

**Treatment:**
- **Treatment / Title** — Describe the procedure (e.g., "Root Canal", "General Checkup").
- **Notes** — Optional internal notes (not sent to the patient).

Click **Create Appointment** to save. A WhatsApp reminder will be scheduled automatically based on your reminder settings.

---

### 3.3 Updating Appointment Status

**Quick confirm** — On the appointments list or dashboard, click the green check (✓) next to any PENDING appointment to mark it CONFIRMED instantly.

**From the detail panel** — Click any appointment row to open the side panel. At the bottom, select any status from the dropdown and it is saved immediately.

Available statuses:
- `PENDING` → `CONFIRMED` → `COMPLETED`
- `PENDING` → `CANCELLED`
- Any status → `NO_SHOW`

---

### 3.4 Cancelling an Appointment

1. Click the appointment row to open its detail panel, **or** click the red × icon in the list.
2. A confirmation dialog appears: **"Are you sure you want to cancel this appointment?"**
3. Click **Cancel Appointment** to confirm. The status changes to `CANCELLED` and the appointment is visually struck through.

> Cancelled appointments are soft-deleted — they remain visible in the list but cannot be edited.

---

### 3.5 Searching and Filtering

Use the filter bar above the appointments list:

| Filter | Options |
|--------|---------|
| **Date Range** | Today · This Week · This Month · Custom |
| **Custom Dates** | From / To date pickers (visible when Custom is selected) |
| **Doctor** | Dropdown of all doctors who have appointments |
| **Status** | All · Confirmed · Pending · Cancelled · Completed · No Show |
| **Search** | Full-text search on patient name and phone number |

Results update immediately as you change filters. Pagination at the bottom shows up to 25 appointments per page (configurable to 10 / 25 / 50).

---

## 4. Calendar View

Navigate to **Calendar** in the sidebar (`/dashboard/calendar`).

The calendar shows a full month grid. Each day cell displays up to 3 appointment pills, color-coded by status. If a day has more than 3 appointments, a "+N more" label appears.

Click any appointment pill to go to the Appointments list pre-filtered to that day.

Use the **List View** button in the top-right to switch back to the appointments table.

---

## 5. Patients

Navigate to **Patients** in the sidebar (`/dashboard/patients`).

The patients directory lists all patients registered at your clinic, showing:
- Name and email
- Phone number
- Number of visits (appointments created)
- Date they were added

Patients are added automatically when you create an appointment with a new patient. They cannot be added or edited from this page directly — use the appointment creation form.

> **Tip:** To find a specific patient's history, use the search in the Appointments list filtered by name or phone.

---

## 6. Doctors

Navigate to **Doctors** in the sidebar (`/dashboard/doctors`).

This page shows all active doctors at your clinic as cards, each displaying:
- Name and color-coded avatar
- Specialty
- Phone number (if set)
- "Active" status indicator

To **add, edit, or deactivate** a doctor, click **Manage Doctors** — this takes you directly to the **Settings → Doctors** tab.

---

## 7. Settings

Navigate to **Settings** in the sidebar (`/dashboard/settings`). Settings are organized into four tabs.

### 7.1 Reminder Schedule

Configure **when** automatic reminders are sent to patients.

| Option | Description |
|--------|-------------|
| **Day Before** | Toggle on/off. Set the time of day to send (e.g., 6:00 PM the evening before). |
| **Hours Before** | Toggle on/off. Set how many hours before the appointment (e.g., 2 hours). |
| **Follow-Up** | Toggle on/off. Sends a follow-up if the patient has not responded after the first reminder. Set the follow-up delay in hours. |

Click **Save Settings** to apply.

---

### 7.2 Message Templates

Customize the text of the WhatsApp messages sent to patients.

Three default templates are provided:

| Template | When sent |
|----------|-----------|
| **Day Before Reminder** | Evening the day before the appointment |
| **Hours Before Reminder** | Hours before the appointment (e.g., 2h) |
| **Follow-Up Reminder** | If patient hasn't responded to the first reminder |

**Template variables** — these placeholders are replaced with real values when the message is sent:

| Placeholder | Replaced with |
|-------------|--------------|
| `{{patientName}}` | Patient's full name |
| `{{doctorName}}` | Doctor's name |
| `{{clinicName}}` | Your clinic's name |
| `{{date}}` | Appointment date (e.g., "Monday, 28 July") |
| `{{time}}` | Appointment time (e.g., "10:00 AM") |
| `{{address}}` | Clinic address |
| `{{hoursCount}}` | Hours remaining until appointment |

Each template has toggle buttons to include **Confirm**, **Cancel**, **Reschedule**, and **Call Us** interactive buttons in the WhatsApp message.

Click the **Edit** (pencil) icon on any template to modify it. Click **Save Template** to apply.

---

### 7.3 Managing Doctors

The **Doctors** tab lists all clinic doctors with options to:

- **Add Doctor** — Click **Add Doctor** and fill in the name, specialty, phone, email, and color. Click **Save**.
- **Edit Doctor** — Click the pencil icon on any doctor card.
- **Deactivate Doctor** — Click the trash icon; the doctor is soft-deactivated (appointments are preserved).

Doctor colors are used to distinguish them on the calendar and appointment list.

---

### 7.4 Clinic Profile

Configure your clinic's basic information:

| Field | Notes |
|-------|-------|
| **Clinic Name** | Required. Appears in reminder messages. |
| **Phone Number** | Your clinic's main contact number. |
| **Website** | Optional. |
| **Full Address** | Used in message templates as `{{address}}`. |
| **Timezone** | Select your local timezone for correct reminder timing. |
| **Clinic Logo** | Drag-and-drop or click to upload a PNG/JPG logo (max 2 MB). |

Click **Save Profile** to apply changes.

---

## 8. Automatic Reminder System

Once an appointment is created, ClinicRemind automatically schedules WhatsApp reminders based on your configured schedule.

**Reminder flow:**

```
Appointment Created
       │
       ├── D-1: Day Before Reminder at configured time
       │         └── Patient receives: "You have an appointment tomorrow..."
       │
       ├── H-N: Hours Before Reminder at configured hours
       │         └── Patient receives: "Your appointment is in 2 hours..."
       │
       └── [If no response] Follow-Up Reminder
                 └── Patient receives: "We noticed you haven't confirmed..."
```

**Patient response buttons** (if enabled on the template):
- **CONFIRM** → Appointment status changes to `CONFIRMED`
- **CANCEL** → Appointment status changes to `CANCELLED`; receptionist is notified
- **RESCHEDULE** → Receptionist is notified to call and reschedule
- **CALL ME** → Receptionist is notified to call the patient

> **Note:** WhatsApp Business API integration requires a configured WhatsApp Business account. Contact your system administrator if reminders are not being sent.

---

## 9. Frequently Asked Questions

**Q: Can I use ClinicRemind on my phone?**
A: Yes. The dashboard is fully responsive. On mobile, use the hamburger menu (☰) to open the sidebar navigation.

**Q: What happens if I create a duplicate patient?**
A: If a patient with the same phone number already exists in your clinic, ClinicRemind automatically uses the existing record instead of creating a duplicate.

**Q: Can I see cancelled appointments?**
A: Yes. In the Appointments list, select "Cancelled" from the Status dropdown filter to see all cancelled appointments.

**Q: How do I add more than one doctor?**
A: Go to **Settings → Doctors** and click **Add Doctor** for each additional doctor.

**Q: What happens if a patient cancels via WhatsApp?**
A: The appointment status is automatically updated to `CANCELLED` and a notification is sent to the receptionist's WhatsApp (if enabled in Settings → Reminder Schedule).

**Q: Can multiple staff members use the same account?**
A: Currently each clinic has one owner account. Multi-member support (ADMIN / STAFF roles) is built into the data model and will be available in a future update.

**Q: Is patient data secure?**
A: All data is stored in a private PostgreSQL database. Clinic data is fully isolated — one clinic cannot access another clinic's data. All connections use HTTPS.

**Q: How do I reset my password?**
A: Click **Forgot password?** on the login page. Enter your email and follow the link sent to your inbox.

---

*For technical support or feature requests, contact your system administrator.*
