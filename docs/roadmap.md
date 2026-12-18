---
status: living
updated_at: "2026-12-18"
---

# Roadmap — studio-management-platform

> **A decomposition, not a promise.** The overall idea broken into incremental steps: what each
> step is, where it comes from, how big it is — or that nobody has looked at it yet — and in which
> order, and parallel lanes, we walk them. **No dates** (except shipped history), **no scores** —
> order is the prioritization. The *solution* for any step lives in its `docs/features/<slug>/`
> spec, not here.

## Destination

A studio business can sign up on a public demo and run its individual appointments in one calendar, booking, rescheduling, cancelling and repeating them without double bookings, each priced from the trainer's hourly rate.

## Steps

| # | Step | Source | Size | Status |
|---|---|---|:---:|---|
| 1 | Project skeleton: app, tests, local database and CI | `architecture-map.md` §Stack, §Module inventory | S | idea |
| 2 | Business sign-up: an administrator registers and logs in on a deployed, labelled demo and sees only their own business's data | `idea-brief.md` §5 Out of scope, §6 Risks, §7 Recommendation | S | idea |
| 3 | Studios and rooms: an administrator manages locations and their rooms | `idea-brief.md` §1 Raw idea, §7 Recommendation | S | idea |
| 4 | Trainers: an administrator manages trainer records | `idea-brief.md` §1 Raw idea, §3 Users | S | idea |
| 5 | Clients: an administrator manages client records | `idea-brief.md` §1 Raw idea, §3 Users | S | idea |
| 6 | Booking calendar: book, reschedule and cancel, see room and trainer availability, no double bookings | `idea-brief.md` §1 Raw idea, §7 Recommendation | M | idea |
| 7 | Automatic pricing: set trainer hourly rates and see each appointment's price | `idea-brief.md` §1 Raw idea, §7 Recommendation | S | idea |
| 8 | Recurring bookings: create and manage repeating appointments | `idea-brief.md` §1 Raw idea, §7 Recommendation | M | idea |

## Not yet specified

Nothing: every step can be stated precisely. What is still undecided is listed under [Open decisions](#open-decisions).

## Out of scope

- Trainer and client logins — only owners and administrators log in (`idea-brief.md` §5).
- Real client data — public deployments are labelled demos that may be wiped (`idea-brief.md` §5).
- Payments, notifications, group classes and CRM features — the product is a simple tool for individual appointments (`idea-brief.md` §5).
- Mobile layout — the UI is desktop-only (`architecture-map.md` §Frontend / UI foundation).

## Open decisions

D1–D3 are to be settled before the calendar's data model, so pricing and recurrence do not force rework.

| # | Question | Type | Owner | Blocks |
|---|---|:---:|:---:|:---:|
| D1 | Does a booking keep its price, or follow the trainer's current rate? | grilling | human | 6, 7 |
| D2 | How do recurring series and single occurrences relate, including clashes? | grilling | human | 6, 8 |
| D3 | Which time zone does a studio use, and what happens to recurring times across daylight saving? | grilling | human | 3, 6, 8 |

## Decisions so far

- React SPA on Supabase, hosted on Vercel → [`ADR-0001`](adr/0001-react-spa-with-supabase.md)
- Feature-Sliced Design → [`ADR-0002`](adr/0002-feature-sliced-design.md)
- PostgreSQL enforces tenant isolation and booking conflicts → [`ADR-0003`](adr/0003-postgres-enforces-invariants.md)
- Three slices, each ending deployed with demo data → [`idea-brief.md` §7](idea-brief.md)

## Dependency graph

```mermaid
flowchart LR
  s1["1 · Skeleton"] -->|needs app, migrations and test harness| s2["2 · Sign-up"]
  s2 -->|rooms belong to a business| s3["3 · Studios and rooms"]
  s2 -->|trainers belong to a business| s4["4 · Trainers"]
  s2 -->|clients belong to a business| s5["5 · Clients"]
  s3 -->|a booking references a room| s6["6 · Calendar"]
  s4 -->|a booking references a trainer| s6
  s5 -->|a booking references a client| s6
  s6 -->|price is calculated for a booking| s7["7 · Pricing"]
  s7 -->|each occurrence needs a price; same booking form| s8["8 · Recurring"]
```

## Execution path

Zones marked `(new)` do not exist yet; re-check them after the skeleton is built. In wave 3 each step adds its own migration; the shared router (`src/app`) and generated `database.types.ts` are reconciled at merge by regenerating types.

| Wave | Steps | Zone per step (why parallel-safe) | Unlocks |
|:---:|---|---|---|
| 1 | 1 | whole repo (new) | 2 |
| 2 | 2 | `src/features`, `src/pages`, `supabase` (new) | 3, 4, 5 |
| 3 | 3 ∥ 4 ∥ 5 | 3: `src/entities/studio` (new) · 4: `src/entities/trainer` (new) · 5: `src/entities/client` (new) | 6 |
| 4 | 6 | `src/widgets`, `src/entities/booking` (new) | 7 |
| 5 | 7 | `src/entities/booking`, `src/entities/trainer` (new) | 8 |
| 6 | 8 | `src/entities/booking`, `src/widgets` (new) | — |

## Shipped

| Step | Shipped | Link |
|---|---|---|
