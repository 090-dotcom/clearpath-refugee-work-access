# ClearPath — Unlocking Displaced Talent

> A humanitarian-tech platform helping skilled refugees overcome barriers to legal employment, employer compliance, and financial access in Kenya.

Built for the **ILO Mini-Hackathon: Unlocking Displaced Talent**

[![SDG 8](https://img.shields.io/badge/SDG-8%20Decent%20Work-orange)](#)
[![SDG 10](https://img.shields.io/badge/SDG-10%20Reduced%20Inequalities-pink)](#)
[![SDG 16](https://img.shields.io/badge/SDG-16%20Peace%20%26%20Justice-blue)](#)

---

## 🎯 Problem

Skilled refugees in Kenya face a compound barrier:
- **Legal complexity** — unclear pathways to work permits and confusing document requirements
- **Employer uncertainty** — many employers don't know how to legally hire refugees
- **Financial exclusion** — refugees struggle to open bank accounts without traditional documents
- **Opportunity gap** — no central, refugee-aware platform for finding work matching their skills

---

## ✅ Solution

ClearPath is a full-stack web application providing:

| Feature | Description |
|---|---|
| 📊 **Dashboard** | Personalized work-readiness tracker with journey steps and outstanding tasks |
| ⚖️ **Work Authorization** | Kenya-specific permit pathways with official government + UNHCR sources |
| 📁 **Document Hub** | Categorized checklist + safe demo upload interface |
| 🏢 **Employer Hub** | Compliance checklist, hiring guide, and benefits information |
| 💳 **Financial Access** | Bank/mobile-money onboarding guidance + refugee-friendly providers |
| 🧭 **Opportunities** | Skills-matched jobs, fellowships, mentorship and training listings |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | Lucide React |
| Routing | React Router v7 |
| Backend | Node.js + Express |
| Database | PostgreSQL + Prisma ORM |
| Auth | JWT (bcryptjs) |
| Validation | Zod |

---

## 📁 Project Structure

```
clearpath-refugee-work-access/
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Sidebar, Topbar, AppLayout
│   │   │   └── ui/             # Badge, Button, Card, ProgressBar, DemoBanner
│   │   ├── context/            # AppContext (global state)
│   │   ├── data/               # demoData.ts (all demo content)
│   │   ├── hooks/              # useChecklist, useLocalStorage
│   │   ├── pages/              # DashboardPage, LegalPage, DocumentsPage, etc.
│   │   └── types/              # Shared TypeScript types
├── backend/                    # Node.js + Express API
│   └── src/
│       ├── routes/             # auth, users, opportunities
│       ├── middleware/         # errorHandler, auth (JWT)
│       └── index.ts            # App entry point
├── prisma/
│   └── schema.prisma           # Full database schema
├── docs/
│   ├── FEATURES.md
│   ├── SDG_ALIGNMENT.md
│   └── ROADMAP.md
├── .env.example
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm 10+
- PostgreSQL 15+ (optional for demo — frontend works without it)

### 1. Clone the repository

```bash
git clone https://github.com/obsidian-high/clearpath-refugee-work-access.git
cd clearpath-refugee-work-access
```

### 2. Frontend (Demo — no database required)

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

Click **"Refugee Demo"** or **"Employer Demo"** on the login page for instant access.

### 3. Backend + Database (Full stack)

```bash
# Terminal 1 — Set up environment
cp .env.example .env
# Edit .env with your PostgreSQL DATABASE_URL and JWT_SECRET

# Install backend dependencies
cd backend
npm install

# Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev --name init

# Start the API server
npm run dev
```

```bash
# Terminal 2 — Run the frontend (pointing to live API)
cd frontend
npm run dev
```

---

## 🔑 Demo Access

The app ships pre-authenticated for demo purposes. Use the login page shortcuts:

| Button | Profile | Role |
|---|---|---|
| **Refugee Demo** | Amara Nkosi — Software Developer, Nairobi | Full refugee workflow |
| **Employer Demo** | Sarah Kamau — TechCorp Kenya | Employer compliance hub |

You can also use the sidebar role switcher to toggle between views without logging out.

---

## 🌐 API Endpoints

```
GET  /api/health                    Health check
POST /api/auth/register             Create account (body: name, email, password, role)
POST /api/auth/login                Login (body: email, password) → { token, user }
GET  /api/users/me                  Get current user (requires Bearer token)
GET  /api/users/me/tasks            Get user tasks
PATCH /api/users/me/tasks/:id       Update task status
GET  /api/opportunities             List opportunities (query: type, sector, q)
GET  /api/opportunities/:id         Get single opportunity
```

---

## 🗄 Database Schema

The PostgreSQL schema covers:
- `users` — authentication and role
- `refugee_profiles` — skills, language, work authorization status
- `employer_profiles` — company, compliance score, hiring stage
- `tasks` — user-specific action items with priority and due dates
- `opportunities` — job/fellowship listings with skills array
- `saved_opportunities` — user bookmarks
- `applications` — application tracking
- `document_checklist_items` — per-user document completion state

See [`prisma/schema.prisma`](./prisma/schema.prisma) for the full schema.

---

## 🔒 Privacy & Demo Safety

- **No real documents are stored** — the upload interface records only file name and size in-browser for demonstration purposes.
- **Demo data is clearly marked** — every section with synthetic data shows an amber "DEMO MODE" banner.
- **Legal guidance is informational only** — all legal content displays a disclaimer and links to official sources (DIS, UNHCR, RAS, KRA).
- **In production**, document storage would require client-side encryption, role-based access controls, and a compliant storage provider.

---

## ⚖️ Disclaimer

ClearPath provides guidance for informational purposes only. It does not constitute legal advice. Always verify requirements with:
- [UNHCR Kenya](https://www.unhcr.org/ke/)
- [Kenya Department of Immigration Services](https://immigration.go.ke/)
- [Refugee Affairs Secretariat](https://www.unhcr.org/ke/refugee-affairs-secretariat)
- [Kituo cha Sheria (Free Legal Aid)](https://www.kituochasheria.or.ke/)

---

## 📈 SDG Alignment

| SDG | Target | ClearPath Contribution |
|---|---|---|
| **SDG 8** Decent Work | 8.5 Full productive employment | Work permit pathways, employer compliance, skills matching |
| **SDG 10** Reduced Inequalities | 10.2 Social and economic inclusion | Removes document and financial barriers |
| **SDG 16** Peace & Justice | 16.3 Access to justice | Links to legal aid, official institutions, Refugee Act 2021 |

See [docs/SDG_ALIGNMENT.md](./docs/SDG_ALIGNMENT.md) for the full analysis.

---

## 🗺 Roadmap

See [docs/ROADMAP.md](./docs/ROADMAP.md) for the full 6-phase development roadmap including:
- Backend API integration
- Multi-language support (Swahili, Arabic, French)
- Live employer job posting
- Credential verification with KNQA
- PWA / offline mode

---

## 👥 Team

Built by **Team Obsidian** for the ILO Mini-Hackathon: Unlocking Displaced Talent.

---

## 📄 License

MIT License — open source, freely usable by humanitarian organisations.
