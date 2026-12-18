---
status: Draft
owner: "yevhenkorol"
updated_at: "2026-12-18"
depth: "medium"
---

# Idea brief — studio-management-platform

## 1. Raw idea

I want to build a simple SaaS platform for managing studios that offer individual appointments, such as Pilates, yoga, fitness, massage, or personal training studios.

The platform is intended for studio owners and administrators who manage multiple locations, training rooms, trainers, and clients.

The idea is to replace fragmented scheduling through spreadsheets, personal calendars, messaging apps, and manual records with a single centralized system.

The main feature is an interactive calendar where administrators can book, reschedule, and cancel individual appointments, manage recurring bookings, see room and trainer availability, prevent double bookings, and automatically calculate appointment prices based on each trainer's hourly rate.

Each business can register independently, create multiple studios and rooms, and manage its own data.

The goal is to keep the product simple, intuitive, and focused on everyday studio administration rather than building a complex CRM or full business management system.

## 2. Problem

**assumption** (owner: "It's my hypothesis"): studios offering individual appointments schedule across spreadsheets, personal calendars, messaging apps and manual records, and would benefit from one centralized system. No studio, incident or frequency has been observed.

Desired outcome (owner-reported intent): administrators book, reschedule and cancel in one calendar without double bookings, with prices calculated automatically.

## 3. Users

- Studio owners and administrators managing locations, rooms, trainers and clients (**owner-reported** target; their need is an **assumption**).
- Trainers and clients are affected by the schedule; the raw idea gives neither of them access.

## 4. Why now

No external trigger or deadline established. The goal is portfolio or learning (**owner-reported**).

## 5. Out of scope

Owner decisions (**owner-reported**):
- Trainer and client logins: only owners and administrators log in.
- Real client data: signup works, but any public deployment is a labelled demo that may be wiped and asks people not to enter real data.
- Constraint: weekends only; no end date or stack requirement stated.

Accepted exclusions:
- Payments, notifications, group classes and CRM features: the raw idea asks for a simple tool for individual appointments.

## 6. Risks

Weakest assumption: studios have this problem and would use this tool. It does not block a portfolio or learning goal.

Predicted risks (independent critique by a separate reviewer; hypotheses, not incidents):
- Rework if the first slice ignores recurring series, the business each record belongs to, or stored prices; a missed business filter would expose another business's data.
- All four features plus weekends-only time may never finish; mitigated by ending each slice deployed.
- Public signup could collect real client data; mitigated by the demo-only decision.

| Claim | Class | Origin | Finding / limit |
|---|---|---|---|
| Fragmented scheduling is a problem | assumption | owner: "It's my hypothesis" | No studio observed |
| Goal is portfolio or learning | owner-reported | interview | Specific learning targets not stated |
| Weekends only | owner-reported | interview | Hours and duration unknown |
| Nothing is built yet | source-verified | repository file listing, commit ec117e9, 2026-12-18 | No code to reuse |

No external research was done; no decision depended on it.

## 7. Recommendation

**Owner-accepted** direction: go on to a spec, in three slices, each ending deployed with demo data:
1. Business signup with data separation, multiple studios and rooms, and a calendar to book, reschedule and cancel that blocks room and trainer double bookings.
2. Automatic pricing from the trainer's hourly rate.
3. Recurring bookings.

The first finished version is all three. Observable result: an administrator completes these flows on the deployed demo.

Tradeoff: the full feature set is kept despite weekends-only time; slicing limits the risk of having nothing to show. Settle the stored-price and recurrence rules in the spec before data modelling, so later slices do not force rework.

Rejected: showing only the full set (nothing to show if work stops); local-only build (harder to show); public open signup (takes on real client data).

Outcome: ready-for-specify

Next action: specify slice 1, with the data-shaping questions in §8 decided there.

## 8. Open questions

All nonblocking for starting the spec; owner: yevhenkorol.

| Unknown | Consequence | Verification action |
|---|---|---|
| Does a booking keep its price, or follow the trainer's current rate? | Rate changes could reprice past bookings | Decide in the spec, before data modelling |
| How do series and single occurrences relate, including clashes? | Conflict logic and data model rework | Decide in the spec, before data modelling |
| Studio time zones and daylight saving | Recurring times may shift | Decide in the spec |
| Stack and learning targets | Affects design choices | Decide before design |
