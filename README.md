# BidCraft AI — AI Grant & RFP Response Automation Platform

Turn 50-page RFPs and grants into compliant, evidence-grounded winning proposals in hours—not weeks.

Built for Proposal Managers and Bid Directors at mid-sized NGOs, engineering/IT consultancies, and development contractors in Dhaka, Bangladesh bidding on World Bank, UNDP, ADB, FCDO, JICA, and Bangladesh e-GP tenders.

## Live Links
- **Live Public URL:** https://bidcraft-ai-bay.vercel.app (verified HTTP 200 across all 12 routes + `/app/*` subroutes, zero login wall)
- **GitHub Repository:** https://github.com/mohammademon10/bidcraft-ai

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn-style UI primitives, Recharts, Lucide Icons
- **Validation & AI Harness:** Zod-validated 3-Agent Orchestrator (`src/lib/agents.ts`) with deterministic `Demo Simulation Mode (Local Seeded Data)` fallback
- **Persistence:** Browser `localStorage` Local Demo Mode fallback + full normalized Supabase PostgreSQL schema with foreign keys, indexes, and RLS (`supabase/schema.sql`)
- **Hosting:** Vercel (`vercel.json` SPA rewrites for all 12 public routes)

## All 12 Public Routes (Zero Login Wall)
1. `/` — Landing page, launch post copy, channel plan, first-100-customers rollout plan
2. `/app` — Main workspace (`/app/ingest`, `/app/scoring`, `/app/compliance`, `/app/drafts`, `/app/analytics`)
3. `/features` — Exact F1–F8 feature claims matrix with clickable deep links
4. `/demo-user` — One-click guided Proposal Manager demo journey
5. `/demo-admin` — One-click Bid Director / Admin approval queue
6. `/admin` — Role switcher, tenant overview, system health, demo reset
7. `/data` — Data dictionary, policy rules, KB records, export/delete controls
8. `/security` — RBAC matrix, RLS, PII masking, prompt-injection defense, known limits
9. `/architecture` — Layered system architecture & data-flow diagram
10. `/presentation` — Executive summary brief
11. `/pitchdeck` — Business model, US$100M 5-year projections, Local → National → Global expansion
12. `/audit` — Append-only audit log + runnable 8-case AI self-evaluation suite (T1–T8)

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Notes
- All business figures on `/pitchdeck` are explicitly labelled **Projection**.
- All problem-sizing impact figures and the fixed exchange rate (`US$1 = ৳120`) are explicitly labelled **Assumption**.
- All sample RFPs, contacts, and outcomes are synthetic data for fictional tenant **Apex Development & Tech Advisory Ltd.**
