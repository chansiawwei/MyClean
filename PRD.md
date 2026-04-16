# Product Requirements Document
## Midnight Audit — F&B Sanitation Platform

**Version:** 1.0  
**Date:** 2026-04-16  
**Status:** Draft

---

## 1. Overview

### 1.1 Product Summary
A client-facing digital platform for Midnight Audit F&B Sanitation — a Malaysian B2B cleaning service targeting the F&B sector. The platform serves two core functions: converting prospective restaurant clients via a high-trust landing page, and retaining active clients via a secure management portal.

### 1.2 Goals
- Establish professional digital credibility to win B2B contracts
- Reduce admin overhead by automating booking, scheduling, and reporting
- Enable rapid communication for emergency dispatch and daily service reports
- Support the sales funnel from cold lead to signed monthly retainer

### 1.3 Non-Goals
- Consumer (B2C) facing features
- In-house payroll, staff rostering, or HR tooling
- Payment processing in v1 (invoicing handled offline)

---

## 2. Users

### 2.1 Primary Users

**Restaurant Manager / Owner**
- Responsible for operations and compliance at their F&B establishment
- Primary decision-maker for contracting cleaning services
- Needs confidence in hygiene standards, scheduling reliability, and audit readiness
- Communication preference: WhatsApp, not email

**Midnight Audit Operations Team (Internal)**
- Dispatches cleaning pods, manages schedules, uploads job reports
- Uses the platform to close the loop with clients after each service visit

### 2.2 Out of Scope for v1
- Cleaning staff (field workers) — no dedicated mobile app required in v1
- Health authority / auditor access

---

## 3. Features

### 3.1 Public Landing Page

**Goal:** Convert cold traffic into booked consultations or trial requests.

**Requirements:**

| ID | Requirement |
|----|-------------|
| LP-01 | Hero section with primary headline focused on "Audit-Ready" value proposition |
| LP-02 | Service cards for each of the three service tiers (Nightly Sweep, Deep Clean, Emergency) |
| LP-03 | Trust signals: certification badges, "food-safe chemicals" callout, before/after photo gallery |
| LP-04 | "First Night Free Trial" CTA — prominent, above the fold on mobile |
| LP-05 | Google Calendar embed or Calendly integration for booking initial consultations |
| LP-06 | WhatsApp click-to-chat button (floating, always visible) linking to business WhatsApp number |
| LP-07 | FAQ section addressing common objections (disruption to operations, pricing, compliance) |
| LP-08 | Fully responsive layout — mobile-first given target audience uses phones primarily |
| LP-09 | Page load under 2.5s on a 4G connection (Vercel deployment) |

---

### 3.2 Client Portal (Authenticated)

**Goal:** Give active clients a self-service hub to manage their account, schedules, and reports.

**Authentication**
| ID | Requirement |
|----|-------------|
| AUTH-01 | Email + password login |
| AUTH-02 | Password reset via email |
| AUTH-03 | Session persistence (stay logged in for 7 days) |
| AUTH-04 | One account per F&B establishment (no multi-tenant sub-accounts in v1) |

**Dashboard**
| ID | Requirement |
|----|-------------|
| DASH-01 | Show upcoming scheduled service visits with date, time, and service type |
| DASH-02 | Show status of last completed job (date, QC sign-off indicator) |
| DASH-03 | Quick-access button to trigger Emergency Post-Incident request |
| DASH-04 | Link to WhatsApp for direct support |

**Schedule Management**
| ID | Requirement |
|----|-------------|
| SCHED-01 | View monthly calendar of scheduled cleanings |
| SCHED-02 | Request a one-off Deep Clean appointment (adds to Google Calendar queue) |
| SCHED-03 | Reschedule or cancel an upcoming appointment with minimum 24-hour notice |
| SCHED-04 | Google Calendar sync — client can subscribe to a feed of their own service dates |

**Job Reports**
| ID | Requirement |
|----|-------------|
| RPT-01 | Per-visit report card: timestamp, team lead name, digital QC checklist results |
| RPT-02 | Before/after photo gallery per job, uploaded by the operations team |
| RPT-03 | Download report as PDF (for record-keeping ahead of health audits) |
| RPT-04 | Reports retained for minimum 12 months |

---

### 3.3 WhatsApp Integration

**Goal:** Support rapid client communication without requiring clients to switch to another tool.

| ID | Requirement |
|----|-------------|
| WA-01 | Click-to-chat deep link on landing page and portal opens WhatsApp to the business number |
| WA-02 | Emergency dispatch request from the portal triggers an automated WhatsApp message to the ops team (via WhatsApp Business API or Twilio) |
| WA-03 | After each job, ops team sends a before/after photo summary to the client via WhatsApp (manual send in v1, platform provides the photos) |

---

### 3.4 Internal Operations View (Admin)

**Goal:** Allow the Midnight Audit ops team to manage client accounts and upload job data.

| ID | Requirement |
|----|-------------|
| ADMIN-01 | Create and manage client accounts |
| ADMIN-02 | Schedule service visits and assign them to a client account |
| ADMIN-03 | Upload job report data: checklist completion, photos, QC lead sign-off |
| ADMIN-04 | View all active contracts and upcoming visits on a master calendar |
| ADMIN-05 | Mark a visit as completed to trigger client-visible report update |

---

## 4. Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Frontend | Next.js (React) | SSR for landing page SEO; client-side portal |
| Backend / API | Node.js API routes (Next.js) | Unified repo, minimal infrastructure |
| Database | MongoDB (Atlas) | Flexible schema for reports and photo metadata |
| Auth | NextAuth.js | Built-in session management, email provider |
| Hosting | Vercel | Zero-config deployment, global CDN |
| File Storage | Vercel Blob or AWS S3 | Before/after photo storage |
| Calendar | Google Calendar API | Scheduling and client feed sync |
| Messaging | WhatsApp Business API (or Twilio) | Emergency dispatch notifications |

---

## 5. Design Principles

- **Trust-first:** Cleanliness and precision must be reflected in the UI — no clutter, generous whitespace, dark/neutral palette with a single accent color
- **Mobile-first:** Restaurant managers check phones, not laptops
- **Minimal friction:** A client should be able to see their next service date within 2 taps of opening the portal
- **B2B credibility:** The aesthetic should feel closer to a professional services firm than a marketplace app

---

## 6. Success Metrics

| Metric | Target (Month 3) |
|--------|-----------------|
| Trial booking conversion rate (landing page CTA → consultation booked) | ≥ 15% |
| Active client portal logins per week | ≥ 80% of contracted clients |
| Support tickets requiring manual ops intervention | < 20% of job cycles |
| Page load time (landing page, mobile, 4G) | < 2.5s |
| Client-reported audit pass rate | 100% |

---

## 7. MVP Scope (Phase 1)

The following constitute the minimum viable product for launch:

1. Public landing page (LP-01 through LP-09)
2. Client portal authentication (AUTH-01 through AUTH-04)
3. Dashboard with upcoming schedule and last job status (DASH-01, DASH-02, DASH-04)
4. Job report view with photos (RPT-01, RPT-02)
5. Admin: create client accounts, schedule visits, upload reports (ADMIN-01 through ADMIN-05)
6. WhatsApp click-to-chat (WA-01)

**Deferred to Phase 2:**
- Google Calendar sync and client feed (SCHED-04)
- PDF report export (RPT-03)
- Emergency dispatch WhatsApp automation (WA-02, WA-03)
- Self-service rescheduling (SCHED-03)
- Referral program tooling

---

## 8. Open Questions

| # | Question | Owner |
|---|----------|-------|
| 1 | Will clients pay per visit or on a monthly retainer invoice? Does v1 need any in-portal billing visibility? | Business |
| 2 | Which WhatsApp Business API provider — direct Meta API or Twilio? | Engineering |
| 3 | What language(s) should the platform support — English only, or Malay + English? | Business |
| 4 | Are before/after photos taken by the QC Lead's personal phone, or a company device? | Operations |
| 5 | Does the "First Night Free" trial flow require a separate sign-up form distinct from regular bookings? | Marketing |
