# ClearPath — Feature Documentation

## 1. Dashboard

The personalized dashboard is the central hub for refugee users. It shows:

- **Welcome card** — displays the user's name, profession, location and top skills.
- **Work-Readiness Gauge** — a radial chart showing the user's overall readiness percentage (68% for the demo profile).
- **Task statistics** — completed, in-progress and not-started counts at a glance.
- **Journey tracker** — a step-by-step employment pathway showing current progress (UNHCR Registration → KRA PIN → Work Permit → Bank Account → Employment).
- **Outstanding tasks** — interactive task cards with priority badges and due dates. Click the circle to mark a task complete.
- **Quick action cards** — links to the four main sections.
- **Category progress bars** — per-category document/setup progress.

**Demo data**: profile data, tasks and progress scores are stored in React context (in-memory + localStorage). No network calls on the dashboard.

---

## 2. Work Authorization (Legal)

A Kenya-specific guide to legal work authorization. All content links to official government and UN sources.

- **Disclaimer banner** — clear statement that content is informational, not legal advice.
- **Kenya Refugee Act 2021 alert** — links to updated legislation that expanded refugee work rights.
- **Work Permit Pathways** — expandable accordion cards for three pathways:
  1. Class G Work Permit (specific employment)
  2. Special Passes (self-employment/informal)
  3. Encampment Policy Exemption (urban refugees)
  Each pathway shows eligibility, step-by-step instructions, typical timeline and a link to the official source.
- **Official Resources tab** — card grid of 8 verified resources (UNHCR, DIS, RAS, KNQA, Kituo cha Sheria, RCK, KRA, Refugee Act).

**Sources**: Kenya DIS, UNHCR Kenya, RAS, Refugee Act 2021 (Refworld).

---

## 3. Document Management

A document readiness tracker with safe demo upload functionality.

- **Overall progress bar** — shows percentage of documents across all categories.
- **Upload zone** — drag-and-drop or click-to-browse area. Accepts PDF, PNG, JPEG up to 5MB.
  - **Demo safety**: only file name and size are recorded. File contents are NEVER sent to any server.
  - Shows clear "demo record only" warning on each uploaded item.
- **Categorized checklist** — four categories with individual progress tracking:
  1. Identity & Status Documents (3 items)
  2. Academic & Professional Credentials (3 items)
  3. Employment & Tax Documents (4 items)
  4. Financial Access Documents (3 items)
- **Source links** — each checklist item that has an official source shows a clickable external link.
- **Persistent state** — checklist state is saved to localStorage and persists across page reloads.

---

## 4. Employer Compliance Hub

A dedicated dashboard for employers hiring refugee talent.

- **Stats bar** — compliance score, steps completed, hiring stage, and refugee talent pool estimate.
- **Employer Journey** — four-stage tracker (Exploring → Onboarding → Hiring → Partner).
- **Compliance Checklist tab** — categorized items (Legal, Tax, Benefits, Policy) with external source links. Radar chart shows compliance profile.
- **Hiring Guide tab** — four step-by-step cards covering: permit verification, Form 36 sponsorship, employment contract, and statutory registrations.
- **Benefits tab** — business case for refugee hiring (diverse skills, ESG/SDG impact, program support).

---

## 5. Financial Access

Guidance on opening financial accounts and accessing financial services as a refugee in Kenya.

- **Onboarding checklist** — interactive checklist for financial setup steps.
- **Financial provider cards** — 5 providers with:
  - Type icon (bank, mobile money, microfinance, NGO)
  - Refugee-friendly badge
  - Required documentation list
  - External link
  - Verification status

**Providers**: M-Pesa, Equity Bank, KCB, Faulu Microfinance, GiveDirectly.

---

## 6. Opportunities

A searchable, filterable board of sample jobs, fellowships, mentorship and training opportunities.

- **Skills-based matching** — each opportunity gets a match score (0–100%) based on skill overlap with the demo refugee profile.
- **Search** — full-text search across title, organization, description and skills.
- **Filters** — filter by opportunity type (Job, Fellowship, Mentorship, Training) and sector.
- **Save** — bookmark opportunities; saved state persists in localStorage.
- **Apply (Demo)** — simulated application tracking; applied state persists in localStorage.
- **Demo banner** — clearly marks all listings as sample/demo data.

---

## 7. Authentication (Architecture-Ready)

The login page demonstrates the full authentication flow:

- Role selector (Refugee / Employer) — switches between demo profiles.
- Email + password form with client-side validation.
- Password show/hide toggle.
- Demo quick-login buttons for instant prototype access.
- Backend JWT auth routes are fully implemented (`/api/auth/register`, `/api/auth/login`).
- Protected routes in the React router redirect unauthenticated users to `/login`.
