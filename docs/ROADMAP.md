# ClearPath — Future Development Roadmap

## Phase 1: MVP (Current — Hackathon Prototype)
- [x] React + TypeScript + Tailwind frontend
- [x] Node.js + Express + Prisma backend skeleton
- [x] Kenya work authorization guidance (3 pathways)
- [x] Document checklist (demo upload, localStorage state)
- [x] Employer compliance hub with radar chart
- [x] Financial access guidance (5 providers)
- [x] Opportunities board with skills matching, search, filter
- [x] JWT auth architecture (login/register routes)
- [x] PostgreSQL schema with full data model

---

## Phase 2: Backend Integration (Month 1–2)
- [ ] Connect React frontend to Express API (replace localStorage with API calls)
- [ ] Implement user registration and JWT login/logout
- [ ] Persist task completions and checklist state to PostgreSQL
- [ ] Real opportunities CRUD with admin panel to add listings
- [ ] File upload to encrypted, access-controlled storage (AWS S3 / Cloudflare R2 with client-side encryption)
- [ ] Email verification and password reset

---

## Phase 3: Content & Localisation (Month 2–3)
- [ ] Multi-language support — Swahili (Kenya), Arabic (South Sudanese and Somali communities), French (DRC, Burundi)
- [ ] Expand content beyond Kenya: Uganda, Ethiopia, South Sudan work authorization
- [ ] Dynamic content management — allow UNHCR / NGO staff to update guidance without code changes
- [ ] Legal aid partner referral system (direct messaging or appointment booking)
- [ ] SMS notifications for task reminders via Africa's Talking

---

## Phase 4: Matching & Trust (Month 3–5)
- [ ] Employer registration and profile management
- [ ] Live opportunity posting by verified employers
- [ ] Advanced skills-based matching algorithm with weighting
- [ ] Employer endorsement and rating system (SDG 8 quality signals)
- [ ] Application tracking dashboard (refugee and employer views)
- [ ] Integration with LinkedIn / Ajira Digital for verified profiles

---

## Phase 5: Financial Inclusion Features (Month 4–6)
- [ ] In-app financial literacy mini-courses
- [ ] Microfinance eligibility checker (input refugee documents, get matched providers)
- [ ] Remittance guidance (sending money home safely)
- [ ] Savings goal tracker integrated with M-Pesa API (sandbox)
- [ ] Grant and fellowship notification system

---

## Phase 6: Verification & Trust Infrastructure (Month 6–12)
- [ ] Credential verification workflow (integration with KNQA for academic credential recognition)
- [ ] Employer compliance badge ("ClearPath Certified Inclusive Employer")
- [ ] Privacy-preserving document sharing using verifiable credentials (W3C VC standard)
- [ ] Government API integrations (DIS permit status, KRA PIN lookup — pending API availability)
- [ ] Refugee community peer-review and mentorship matching

---

## Technical Debt & Infrastructure
- [ ] Code-split frontend bundles (current build ~750KB, target <300KB initial load)
- [ ] Automated testing (Vitest unit tests, Playwright E2E)
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Rate limiting, audit logging, and security hardening
- [ ] WCAG 2.1 AA accessibility audit and remediation
- [ ] PWA / offline mode (critical for areas with unstable internet)
- [ ] Docker Compose for one-command local setup

---

## Partnership Goals
- UNHCR Kenya PROSPECTS programme integration
- Refugee Affairs Secretariat (RAS) official endorsement
- Ajira Digital (Ministry of ICT) partnership for digital skills matching
- Equity Bank / KCB refugee account opening referral link
- Kituo cha Sheria and RCK referral pipeline
- ILO PROSPECTS fund application
