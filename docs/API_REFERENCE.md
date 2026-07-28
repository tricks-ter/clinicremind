# ClinicRemind — API Reference

> All REST API endpoints provided by ClinicRemind. Every endpoint (except `/api/auth/*`) requires an authenticated session cookie obtained by signing in via the web interface or NextAuth.js.

---

## Table of Contents

1. [Overview](#1-overview)
2. [Authentication](#2-authentication)
3. [Appointments](#3-appointments)
   - [List Appointments](#31-list-appointments)
   - [Create Appointment](#32-create-appointment)
   - [Get Appointment](#33-get-appointment)
   - [Update Appointment](#34-update-appointment)
   - [Delete Appointment](#35-delete-appointment)
   - [Update Appointment Status](#36-update-appointment-status)
4. [Patients](#4-patients)
   - [Search Patients](#41-search-patients)
   - [Create Patient](#42-create-patient)
5. [Doctors](#5-doctors)
   - [List Doctors](#51-list-doctors)
   - [Create Doctor](#52-create-doctor)
   - [Get Doctor](#53-get-doctor)
   - [Update Doctor](#54-update-doctor)
   - [Deactivate Doctor](#55-deactivate-doctor)
6. [Clinics](#6-clinics)
   - [List Clinics](#61-list-clinics)
7. [Settings — Clinic Profile](#7-settings--clinic-profile)
   - [Get Clinic Profile](#71-get-clinic-profile)
   - [Update Clinic Profile](#72-update-clinic-profile)
8. [Settings — Reminder Schedule](#8-settings--reminder-schedule)
   - [Get Reminder Settings](#81-get-reminder-settings)
   - [Update Reminder Settings](#82-update-reminder-settings)
9. [Settings — Message Templates](#9-settings--message-templates)
   - [List Templates](#91-list-templates)
   - [Create Template](#92-create-template)
   - [Get Template](#93-get-template)
   - [Update Template](#94-update-template)
10. [Cron — Reminder Scheduler](#10-cron--reminder-scheduler)
11. [Webhooks — WhatsApp](#11-webhooks--whatsapp)
12. [Error Responses](#12-error-responses)
13. [Types Reference](#13-types-reference)

---

## 1. Overview

### Base URL

```
http://localhost:3000        (development)
https://your-domain.com      (production)
```

### Content type

All request and response bodies are JSON:

```
Content-Type: application/json
Accept: application/json
```

### Authentication

All protected endpoints require an authenticated session. Session cookies are set automatically when signing in through the web UI. For programmatic access, obtain a session by calling the NextAuth.js sign-in endpoint first.

### Response format

Successful responses return the resource directly (no envelope wrapper), except for paginated lists which use:

```json
{
  "appointments": [...],
  "total": 42,
  "page": 1,
  "limit": 25,
  "pages": 2
}
```

Error responses always follow:

```json
{
  "error": "Human-readable error message"
}
```

---

## 2. Authentication

Authentication is handled by NextAuth.js. The API uses session cookies — no API keys or Bearer tokens.

### Sign In

```
POST /api/auth/callback/credentials
```

| Body field | Type | Required |
|-----------|------|----------|
| `email` | `string` | ✓ |
| `password` | `string` | ✓ |

This endpoint is managed by NextAuth.js and sets a session cookie on success.

### Sign Out

```
POST /api/auth/signout
```

Clears the session cookie.

### Session Cookie

Once signed in, all subsequent requests to the API automatically carry the session cookie. There is no need to manually attach tokens.

---

## 3. Appointments

All appointment endpoints are scoped to the **authenticated user's clinic**. A user cannot access appointments from another clinic.

---

### 3.1 List Appointments

```
GET /api/appointments
```

Returns a paginated list of appointments for the authenticated clinic.

**Query parameters**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `dateRange` | `"today"` \| `"week"` \| `"month"` \| `"custom"` | `"today"` | Predefined date range |
| `startDate` | `string` (ISO date) | — | Start of custom range (requires `dateRange=custom`) |
| `endDate` | `string` (ISO date) | — | End of custom range (requires `dateRange=custom`) |
| `doctorName` | `string` | — | Filter by doctor name (partial match) |
| `status` | `AppointmentStatus` | — | Filter by exact status |
| `search` | `string` | — | Search patient first name, last name, or phone |
| `page` | `number` | `1` | Page number (1-indexed) |
| `limit` | `number` | `25` | Results per page (max recommended: 50) |

**Example request**

```
GET /api/appointments?dateRange=week&status=PENDING&page=1&limit=25
```

**Example response** `200 OK`

```json
{
  "appointments": [
    {
      "id": "clx1234abcd",
      "clinicId": "clx_clinic_001",
      "patientId": "clx_patient_001",
      "doctorId": null,
      "title": "General Checkup",
      "description": null,
      "scheduledAt": "2024-07-15T09:00:00.000Z",
      "durationMin": 30,
      "doctorName": "Dr. Rahman",
      "status": "PENDING",
      "source": "MANUAL",
      "notes": null,
      "cancellationReason": null,
      "createdBy": null,
      "createdAt": "2024-07-14T10:00:00.000Z",
      "updatedAt": "2024-07-14T10:00:00.000Z",
      "deletedAt": null,
      "patient": {
        "id": "clx_patient_001",
        "clinicId": "clx_clinic_001",
        "firstName": "Ahmed",
        "lastName": "Rahman",
        "phone": "+8801700000001",
        "email": null,
        "createdAt": "2024-07-01T00:00:00.000Z"
      },
      "clinic": {
        "id": "clx_clinic_001",
        "name": "Rahman Medical Center",
        "slug": "rahman-medical-center"
      },
      "reminders": []
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 25,
  "pages": 1
}
```

**Error responses**

| Status | Condition |
|--------|-----------|
| `401` | No session / not authenticated |
| `404` | Authenticated user has no clinic |

---

### 3.2 Create Appointment

```
POST /api/appointments
```

Creates a new appointment. Optionally creates a new patient if `newPatient` is provided.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `patientId` | `string` | ✓ (or `newPatient`) | ID of an existing patient |
| `newPatient` | `object` | ✓ (or `patientId`) | Create a new patient inline |
| `newPatient.firstName` | `string` | ✓ | Patient first name |
| `newPatient.lastName` | `string` | ✓ | Patient last name |
| `newPatient.phone` | `string` | ✓ | Patient phone number |
| `newPatient.email` | `string` | — | Patient email (optional) |
| `doctorName` | `string` | ✓ | Doctor's name |
| `date` | `string` | ✓ | Appointment date in `YYYY-MM-DD` format |
| `time` | `string` | ✓ | Appointment time in `h:mm AM/PM` format (e.g., `"9:00 AM"`) |
| `durationMin` | `number` | — | Duration in minutes (default: `30`) |
| `title` | `string` | ✓ | Treatment / appointment title |
| `notes` | `string` | — | Internal notes (not sent to patient) |
| `description` | `string` | — | Additional description |

**Example request — existing patient**

```json
{
  "patientId": "clx_patient_001",
  "doctorName": "Dr. Rahman",
  "date": "2024-07-20",
  "time": "10:00 AM",
  "durationMin": 30,
  "title": "Root Canal"
}
```

**Example request — new patient**

```json
{
  "newPatient": {
    "firstName": "Fatema",
    "lastName": "Begum",
    "phone": "+8801800000002"
  },
  "doctorName": "Dr. Karim",
  "date": "2024-07-21",
  "time": "11:30 AM",
  "durationMin": 45,
  "title": "Dental Cleaning",
  "notes": "First visit"
}
```

**Example response** `201 Created`

```json
{
  "id": "clx_appt_new",
  "clinicId": "clx_clinic_001",
  "patientId": "clx_patient_002",
  "doctorName": "Dr. Karim",
  "title": "Dental Cleaning",
  "scheduledAt": "2024-07-21T05:30:00.000Z",
  "durationMin": 45,
  "status": "PENDING",
  "notes": "First visit",
  "createdAt": "2024-07-14T12:00:00.000Z",
  "patient": { ... },
  "clinic": { ... }
}
```

**Error responses**

| Status | Condition |
|--------|-----------|
| `400` | Neither `patientId` nor `newPatient` provided |
| `401` | Not authenticated |
| `404` | Clinic not found for user |

---

### 3.3 Get Appointment

```
GET /api/appointments/:id
```

Returns a single appointment with patient, clinic, and reminders.

**Example response** `200 OK`

```json
{
  "id": "clx1234abcd",
  "title": "General Checkup",
  "scheduledAt": "2024-07-15T09:00:00.000Z",
  "status": "CONFIRMED",
  "patient": { ... },
  "clinic": { ... },
  "reminders": [
    {
      "id": "clx_reminder_001",
      "type": "DAY_BEFORE",
      "scheduledAt": "2024-07-14T12:00:00.000Z",
      "status": "DELIVERED",
      "patientResponse": "CONFIRMED"
    }
  ]
}
```

**Error responses**

| Status | Condition |
|--------|-----------|
| `401` | Not authenticated |
| `404` | Appointment not found |

---

### 3.4 Update Appointment

```
PUT /api/appointments/:id
```

Updates an appointment's scheduling or details. Only provided fields are updated.

**Request body** (all fields optional)

| Field | Type | Description |
|-------|------|-------------|
| `doctorName` | `string` | Doctor's name |
| `date` | `string` | New date (`YYYY-MM-DD`). Must be provided with `time`. |
| `time` | `string` | New time (`h:mm AM/PM`). Must be provided with `date`. |
| `durationMin` | `number` | Duration in minutes |
| `title` | `string` | Treatment title |
| `notes` | `string` | Internal notes |
| `description` | `string` | Description |

**Example request**

```json
{
  "date": "2024-07-22",
  "time": "2:00 PM",
  "durationMin": 60
}
```

**Example response** `200 OK`

Returns the full updated appointment object.

---

### 3.5 Delete Appointment

```
DELETE /api/appointments/:id
```

Soft-deletes an appointment (sets `deletedAt` and `status = "CANCELLED"`). The appointment remains in the database and will not appear in list results.

**Example response** `200 OK`

```json
{ "success": true }
```

---

### 3.6 Update Appointment Status

```
PATCH /api/appointments/:id/status
```

Updates the status of a single appointment.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `status` | `AppointmentStatus` | ✓ | New status value |

Valid status values: `"PENDING"` · `"SCHEDULED"` · `"CONFIRMED"` · `"COMPLETED"` · `"CANCELLED"` · `"NO_SHOW"`

**Example request**

```json
{ "status": "CONFIRMED" }
```

**Example response** `200 OK`

Returns the updated appointment with `patient` included.

**Error responses**

| Status | Condition |
|--------|-----------|
| `400` | `status` is not a valid AppointmentStatus |
| `401` | Not authenticated |

---

## 4. Patients

---

### 4.1 Search Patients

```
GET /api/patients?q=<query>
```

Searches patients in the authenticated clinic by first name, last name, or phone number.

**Query parameters**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | `string` | ✓ | Search query (minimum 1 character) |

Returns an empty array if `q` is blank.

**Example request**

```
GET /api/patients?q=ahmed
```

**Example response** `200 OK`

```json
[
  {
    "id": "clx_patient_001",
    "clinicId": "clx_clinic_001",
    "firstName": "Ahmed",
    "lastName": "Rahman",
    "phone": "+8801700000001",
    "email": null,
    "dateOfBirth": null,
    "notes": null,
    "preferredLanguage": "EN",
    "optOutReminders": false,
    "createdAt": "2024-07-01T00:00:00.000Z",
    "updatedAt": "2024-07-01T00:00:00.000Z",
    "deletedAt": null
  }
]
```

**Error responses**

| Status | Condition |
|--------|-----------|
| `401` | Not authenticated |
| `404` | Clinic not found |

---

### 4.2 Create Patient

```
POST /api/patients
```

Creates a new patient record for the authenticated clinic.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `firstName` | `string` | ✓ | Patient first name |
| `lastName` | `string` | ✓ | Patient last name |
| `phone` | `string` | ✓ | Phone number (must be unique within the clinic) |
| `email` | `string` | — | Email address |
| `notes` | `string` | — | Internal notes about the patient |

**Example response** `201 Created`

Returns the newly created patient object.

**Error responses**

| Status | Condition |
|--------|-----------|
| `400` | `firstName`, `lastName`, or `phone` is missing |
| `401` | Not authenticated |
| `404` | Clinic not found |
| `409` | A patient with this phone number already exists |

The `409` response includes the existing patient:

```json
{
  "error": "Patient with this phone already exists",
  "patient": { ... }
}
```

---

## 5. Doctors

---

### 5.1 List Doctors

```
GET /api/doctors
```

Returns all doctors for the authenticated clinic.

**Query parameters**

| Parameter | Type | Description |
|-----------|------|-------------|
| `clinicId` | `string` | Override clinic ID (optional, defaults to user's clinic) |

**Example response** `200 OK`

```json
[
  {
    "id": "clx_doctor_001",
    "clinicId": "clx_clinic_001",
    "name": "Dr. Karim Uddin",
    "specialization": "General Physician",
    "phone": "+8801700000100",
    "email": "dr.karim@clinic.com",
    "colorCode": "#0D9488",
    "isActive": true
  }
]
```

---

### 5.2 Create Doctor

```
POST /api/doctors
```

Adds a new doctor to the authenticated clinic.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | `string` | ✓ | Doctor's full name |
| `specialization` | `string` | — | Specialty (e.g., "Cardiologist") |
| `phone` | `string` | — | Contact phone number |
| `email` | `string` | — | Email address |
| `colorCode` | `string` | — | Hex color for UI (default: `"#0D9488"`) |

**Example request**

```json
{
  "name": "Dr. Nadia Islam",
  "specialization": "Cardiologist",
  "phone": "+8801900000001",
  "colorCode": "#7C3AED"
}
```

**Example response** `201 Created`

Returns the created doctor object.

**Error responses**

| Status | Condition |
|--------|-----------|
| `400` | `name` is missing or empty |
| `401` | Not authenticated |
| `404` | Clinic not found |

---

### 5.3 Get Doctor

```
GET /api/doctors/:id
```

Returns a single doctor by ID.

**Error responses**

| Status | Condition |
|--------|-----------|
| `401` | Not authenticated |
| `404` | Doctor not found |

---

### 5.4 Update Doctor

```
PUT /api/doctors/:id
```

Updates a doctor's information.

**Request body** (all fields optional)

| Field | Type | Description |
|-------|------|-------------|
| `name` | `string` | Doctor's full name |
| `specialization` | `string` | Specialty |
| `phone` | `string` | Contact phone |
| `email` | `string` | Email address |
| `colorCode` | `string` | Hex color |
| `isActive` | `boolean` | Active status |

**Example response** `200 OK`

Returns the updated doctor object.

**Error responses**

| Status | Condition |
|--------|-----------|
| `401` | Not authenticated |
| `404` | Clinic not found or doctor not in clinic |

---

### 5.5 Deactivate Doctor

```
DELETE /api/doctors/:id
```

Soft-deactivates a doctor (sets `isActive = false`). Existing appointments are preserved.

**Example response** `200 OK`

Returns the updated doctor object with `isActive: false`.

---

## 6. Clinics

### 6.1 List Clinics

```
GET /api/clinics
```

Returns all clinics in the system. This endpoint is **public** — no authentication required.

**Example response** `200 OK`

```json
[
  {
    "id": "clx_clinic_001",
    "name": "Rahman Medical Center",
    "slug": "rahman-medical-center",
    "email": "info@rahman.clinic",
    "phone": "+8801700000000",
    "address": "123 Main Street, Dhaka",
    "timezone": "Asia/Dhaka",
    "language": "EN",
    "logoUrl": null,
    "website": "https://rahman.clinic",
    "isActive": true
  }
]
```

---

## 7. Settings — Clinic Profile

### 7.1 Get Clinic Profile

```
GET /api/settings/clinic
```

Returns the authenticated user's clinic profile.

**Example response** `200 OK`

```json
{
  "id": "clx_clinic_001",
  "name": "Rahman Medical Center",
  "slug": "rahman-medical-center",
  "email": "info@rahman.clinic",
  "phone": "+8801700000000",
  "address": "123 Main Street, Dhaka 1200",
  "timezone": "Asia/Dhaka",
  "language": "EN",
  "logoUrl": "https://cdn.example.com/logo.png",
  "website": "https://rahman.clinic",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-07-14T10:00:00.000Z"
}
```

---

### 7.2 Update Clinic Profile

```
PUT /api/settings/clinic
```

Updates the clinic profile. Only provided fields are updated.

**Request body** (all fields optional)

| Field | Type | Description |
|-------|------|-------------|
| `name` | `string` | Clinic display name |
| `phone` | `string` | Contact phone |
| `address` | `string` | Full address |
| `timezone` | `string` | IANA timezone (e.g., `"Asia/Dhaka"`) |
| `website` | `string` | Website URL |
| `logoUrl` | `string` | Logo image URL or base64 data URI |

**Example request**

```json
{
  "name": "Rahman Medical Center",
  "phone": "+8801700000000",
  "address": "123 Main Street, Dhaka 1200, Bangladesh",
  "timezone": "Asia/Dhaka"
}
```

**Example response** `200 OK`

Returns the full updated clinic object.

---

## 8. Settings — Reminder Schedule

### 8.1 Get Reminder Settings

```
GET /api/settings/reminder
```

Returns the reminder schedule settings for the authenticated clinic. If no settings have been saved yet, returns the default values.

**Example response** `200 OK`

```json
{
  "id": "clx_reminder_settings_001",
  "clinicId": "clx_clinic_001",
  "sendDayBefore": true,
  "dayBeforeTime": "18:00",
  "sendHoursBefore": true,
  "hoursBeforeCount": 2,
  "hoursBeforeTime": "09:00",
  "sendFollowUpIfNoResponse": false,
  "followUpHoursBefore": 1,
  "enableWaitlist": false,
  "notifyReceptionistOnCancel": true,
  "notifyReceptionistOnNoResponse": false,
  "defaultMessageLanguage": "EN"
}
```

> When no settings exist, returns defaults without an `id` or `clinicId` field.

---

### 8.2 Update Reminder Settings

```
PUT /api/settings/reminder
```

Creates or updates reminder settings (upsert). Missing fields keep their previous value or use the default.

**Request body**

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `sendDayBefore` | `boolean` | `true` | Enable the day-before reminder |
| `dayBeforeTime` | `string` | `"18:00"` | Time to send the day-before reminder (24h format `HH:MM`) |
| `sendHoursBefore` | `boolean` | `true` | Enable the hours-before reminder |
| `hoursBeforeCount` | `number` | `2` | How many hours before to send |
| `sendFollowUpIfNoResponse` | `boolean` | `false` | Send a follow-up if the patient hasn't responded |
| `followUpHoursBefore` | `number` | `1` | Hours before appointment to send the follow-up |

**Example request**

```json
{
  "sendDayBefore": true,
  "dayBeforeTime": "17:00",
  "sendHoursBefore": true,
  "hoursBeforeCount": 3,
  "sendFollowUpIfNoResponse": true,
  "followUpHoursBefore": 2
}
```

**Example response** `200 OK`

Returns the full `ReminderSettings` object.

---

## 9. Settings — Message Templates

### 9.1 List Templates

```
GET /api/settings/templates
```

Returns message templates for the authenticated clinic. If none have been created yet, returns the default templates.

**Example response** `200 OK`

```json
{
  "templates": [
    {
      "id": "clx_template_001",
      "clinicId": "clx_clinic_001",
      "templateName": "Day Before Reminder",
      "reminderType": "DAY_BEFORE",
      "messageBody": "Dear {{patientName}}, you have an appointment with {{doctorName}} at {{clinicName}} tomorrow at {{time}}...",
      "language": "EN",
      "hasConfirmButton": true,
      "hasCancelButton": true,
      "hasRescheduleButton": false,
      "hasCallButton": false,
      "isActive": true
    }
  ],
  "isDefault": false
}
```

When `isDefault: true`, the returned templates are the system defaults and have not yet been saved to the database.

---

### 9.2 Create Template

```
POST /api/settings/templates
```

Creates a new message template for the clinic.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `templateName` | `string` | ✓ | Display name |
| `reminderType` | `ReminderType` | ✓ | When this template is used |
| `messageBody` | `string` | ✓ | Template text with `{{placeholder}}` variables |
| `language` | `"EN"` \| `"BN"` | — | Language (default: `"EN"`) |
| `hasConfirmButton` | `boolean` | — | Include a Confirm button |
| `hasCancelButton` | `boolean` | — | Include a Cancel button |
| `hasRescheduleButton` | `boolean` | — | Include a Reschedule button |
| `hasCallButton` | `boolean` | — | Include a Call Us button |
| `isActive` | `boolean` | — | Active status (default: `true`) |

Valid `reminderType` values: `"HOURS_48"` · `"HOURS_24"` · `"HOURS_2"` · `"DAY_BEFORE"` · `"HOURS_BEFORE"` · `"FOLLOW_UP"` · `"CUSTOM"`

**Example response** `201 Created`

Returns the created template object.

---

### 9.3 Get Template

```
GET /api/settings/templates/:id
```

Returns a single template by ID.

---

### 9.4 Update Template

```
PUT /api/settings/templates/:id
```

Updates a message template. Only provided fields are updated.

**Request body** (all fields optional)

| Field | Type | Description |
|-------|------|-------------|
| `messageBody` | `string` | Template text |
| `language` | `"EN"` \| `"BN"` | Language |
| `hasConfirmButton` | `boolean` | |
| `hasCancelButton` | `boolean` | |
| `hasRescheduleButton` | `boolean` | |
| `hasCallButton` | `boolean` | |
| `isActive` | `boolean` | |

**Example request**

```json
{
  "messageBody": "Dear {{patientName}}, your appointment at {{clinicName}} is tomorrow at {{time}}. Reply 1 to confirm.",
  "hasConfirmButton": true,
  "hasCancelButton": true
}
```

**Example response** `200 OK`

Returns the full updated template object.

---

## 10. Cron — Reminder Scheduler

```
GET /api/cron/reminders
```

Scans all appointments and sends WhatsApp reminders that are due within the next 15-minute window. Designed to be called every 15 minutes by an external scheduler (Vercel Cron, cron-job.org, etc.).

**Authentication:** `x-cron-secret` header must match the `CRON_SECRET` environment variable.

**Request headers**

| Header | Required | Description |
|--------|----------|-------------|
| `x-cron-secret` | ✓ | Shared secret matching `CRON_SECRET` env var |

**Example response** `200 OK`

```json
{
  "success": true,
  "timestamp": "2024-07-20T08:00:00.000Z",
  "sent": 4,
  "failed": 0,
  "skipped": 12
}
```

**Error responses**

| Status | Condition |
|--------|-----------|
| `401` | Missing or incorrect `x-cron-secret` header |
| `500` | Scheduler job threw an unexpected error |

> **Vercel Cron:** The `vercel.json` file configures this endpoint to run automatically every 15 minutes. Add `CRON_SECRET` to your Vercel environment variables.

---

## 11. Webhooks — WhatsApp

```
POST /api/webhooks/whatsapp
```

Receives incoming WhatsApp messages from Twilio and processes patient responses (CONFIRM / CANCEL / RESCHEDULE / CALL ME).

**Authentication:** Twilio request signature validated via HMAC-SHA1 against `TWILIO_AUTH_TOKEN`. Signature validation is skipped when `WHATSAPP_MODE=demo`.

**Request body** (Twilio `application/x-www-form-urlencoded`)

| Field | Description |
|-------|-------------|
| `From` | Sender's WhatsApp number (e.g. `whatsapp:+8801700000001`) |
| `Body` | Message text (e.g. `CONFIRM`, `CANCEL`, `1`, `YES`) |
| `MessageSid` | Twilio message identifier |
| `AccountSid` | Twilio account identifier |

**Response** `200 OK` — empty TwiML

```xml
<?xml version="1.0" encoding="UTF-8"?><Response></Response>
```

**Patient response keywords processed:**

| Keyword(s) | Action |
|-----------|--------|
| `CONFIRM`, `YES`, `1`, `✅`, `হ্যাঁ`, `confirm` | Set appointment status → `CONFIRMED` |
| `CANCEL`, `NO`, `2`, `❌`, `cancel` | Set appointment status → `CANCELLED` |
| `RESCHEDULE`, `3`, `CALL`, `CALL ME` | Triggers staff notification |

**Error responses**

| Status | Condition |
|--------|-----------|
| `403` | Invalid Twilio signature (production mode only) |
| `500` | Internal server error processing the message |

---

## 12. Error Responses

All errors follow the same shape:

```json
{
  "error": "Human-readable description"
}
```

### Common HTTP status codes

| Code | Meaning |
|------|---------|
| `200` | OK — request succeeded |
| `201` | Created — resource was created |
| `400` | Bad Request — invalid input or missing required field |
| `401` | Unauthorized — no valid session |
| `404` | Not Found — resource or clinic not found |
| `409` | Conflict — resource already exists (e.g., duplicate patient phone) |
| `500` | Internal Server Error — unexpected server error |

---

## 13. Types Reference

### AppointmentStatus

```ts
type AppointmentStatus =
  | "PENDING"      // Created, not yet confirmed
  | "SCHEDULED"    // Explicitly scheduled
  | "CONFIRMED"    // Patient confirmed
  | "COMPLETED"    // Appointment finished
  | "CANCELLED"    // Cancelled by staff or patient
  | "NO_SHOW"      // Patient did not appear
```

### ReminderType

```ts
type ReminderType =
  | "HOURS_48"      // 48 hours before
  | "HOURS_24"      // 24 hours before
  | "HOURS_2"       // 2 hours before
  | "DAY_BEFORE"    // Day-before reminder (configurable time)
  | "HOURS_BEFORE"  // Hours-before reminder (configurable count)
  | "FOLLOW_UP"     // Follow-up after no response
  | "CUSTOM"        // Custom timing
```

### ReminderStatus

```ts
type ReminderStatus =
  | "SCHEDULED"   // Queued to be sent
  | "SENT"        // Delivered to WhatsApp API
  | "DELIVERED"   // Delivered to device
  | "READ"        // Read by patient
  | "FAILED"      // Delivery failed
```

### PatientResponse

```ts
type PatientResponse =
  | "NONE"                // No response yet
  | "CONFIRMED"           // Patient tapped Confirm
  | "CANCELLED"           // Patient tapped Cancel
  | "RESCHEDULE_REQUEST"  // Patient tapped Reschedule
  | "CALL_ME"             // Patient tapped Call Me
```

### Role

```ts
type Role = "OWNER" | "ADMIN" | "STAFF"
```

### Language

```ts
type Language = "EN" | "BN"
```

---

## Template Variables

Use these placeholders in `messageBody` for `MessageTemplate` records:

| Variable | Description |
|----------|-------------|
| `{{patientName}}` | Patient's full name (`firstName lastName`) |
| `{{doctorName}}` | Doctor's name |
| `{{clinicName}}` | Clinic name |
| `{{date}}` | Appointment date (formatted, e.g., "Monday, 28 July 2024") |
| `{{time}}` | Appointment time (e.g., "10:00 AM") |
| `{{address}}` | Clinic address |
| `{{hoursCount}}` | Hours remaining until appointment |

---

*For questions about the API, refer to the [Developer Guide](DEVELOPER_GUIDE.md) or open a GitHub issue.*
