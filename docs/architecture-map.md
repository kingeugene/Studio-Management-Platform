---
status: current
mode: greenfield-bootstrap
updated_at: "2026-12-18"
reflects_commit: "19a49d7"
language: "typescript"
build_cmd: "pnpm build"
test_cmd: "pnpm test"
lint_cmd: "pnpm lint"
migration_tool: "supabase cli"
frontend: "react + shadcn/ui + tailwind"
---

# Architecture map — studio-management-platform

> **Target** foundation: nothing here is built yet. Produced by `survey` (greenfield) from `docs/idea-brief.md`
> and the owner's choices, materialized by `scaffold`, read by specify / design / data-model / implement.

## Stack

- Language / runtime: TypeScript; Node 26 for tooling only. No application server.
- Frontend: React SPA built with Vite, React Router, TanStack Query, React Hooks for local state (no Redux), React Hook Form + Zod, date-fns, React Big Calendar.
- UI: shadcn/ui + Tailwind CSS.
- Backend: Supabase (PostgreSQL, Supabase Auth), accessed through supabase-js.
- Hosting: Vercel (static SPA) + Supabase Cloud free plan.
- Build / test / lint: `pnpm build` (type check + Vite build), `pnpm test` (Vitest unit and component), `pnpm test:integration` (Vitest against local Supabase, needs Docker), `pnpm lint` (ESLint + Steiger + Prettier check).
- Versions: latest stable at scaffold time, pinned by `pnpm-lock.yaml`.

## C4 — system as it is

Target baseline.

```mermaid
C4Container
    title Target containers - studio-management-platform
    Person(admin, "Owner or administrator", "Runs studios, books appointments")
    System_Boundary(sys, "Studio management platform") {
        Container(spa, "Web SPA", "React, TypeScript, Vite", "Desktop-only UI, hosted on Vercel")
        Container(auth, "Auth", "Supabase Auth", "Signup, login, sessions")
        Container(api, "Data API", "Supabase PostgREST", "Table access and RPC to SQL functions")
        ContainerDb(db, "Database", "PostgreSQL", "Business data, RLS policies, booking constraints")
    }
    Rel(admin, spa, "Uses", "HTTPS")
    Rel(spa, auth, "Signs in", "supabase-js")
    Rel(spa, api, "Reads and writes", "supabase-js")
    Rel(api, db, "Queries as the signed-in user", "SQL")
    Rel(auth, db, "Stores users", "SQL")
```

## Module inventory

Feature-Sliced Design layers. A layer imports only from layers below it; a slice is imported only through its `index.ts`.

| Module | Path | Layers | Wired at | Responsibility |
|---|---|---|---|---|
| app | `src/app` | FSD app | `src/main.tsx` | Providers, router, global styles |
| pages | `src/pages` | FSD pages | `src/app` router | One slice per route |
| widgets | `src/widgets` | FSD widgets | pages | Composite blocks such as the calendar |
| features | `src/features` | FSD features | pages, widgets | User actions such as booking or cancelling |
| entities | `src/entities` | FSD entities | features, widgets, pages | Business objects, their queries and Zod schemas |
| shared | `src/shared` | FSD shared | everywhere | UI kit, Supabase client, generated DB types, utilities |
| database | `supabase` | migrations, rollbacks, seed | Supabase CLI | Schema, RLS, constraints, SQL functions |

## Conventions (cited — the rules a new feature must match)

- **Module wiring:** FSD slices with `index.ts` public API, checked by Steiger — `docs/adr/0002-feature-sliced-design.md`
- **Data access:** one client in `shared/api`; queries and mutations are TanStack Query hooks inside the owning slice's `api` segment; components do not call Supabase directly — `docs/adr/0001-react-spa-with-supabase.md`
- **Types:** database types are generated into `shared/api/database.types.ts`, never hand-written — `docs/adr/0001-react-spa-with-supabase.md`
- **Error handling:** query and mutation functions throw on a Supabase `error`; known Postgres codes are mapped to user messages (`23P01`, overlapping booking); forms show validation errors inline — `docs/adr/0003-postgres-enforces-invariants.md`
- **IDs:** `uuid` primary keys, `default gen_random_uuid()` — `docs/adr/0003-postgres-enforces-invariants.md`
- **Tenancy:** every business-owned table has `business_id`, RLS enabled and policies based on the user's membership; references between tables use composite foreign keys including `business_id`, because foreign key checks bypass RLS — `docs/adr/0003-postgres-enforces-invariants.md`
- **Booking conflicts:** exclusion constraints (`btree_gist`) on room and time range and on trainer and time range, ignoring cancelled bookings; times are `timestamptz` — `docs/adr/0003-postgres-enforces-invariants.md`
- **Server logic:** SQL functions called by RPC for multi-row atomic work; `security invoker` by default, `security definer` only where required, with `set search_path = ''`; no Edge Functions — `docs/adr/0003-postgres-enforces-invariants.md`
- **Secrets:** only the Supabase URL and public anon key reach the browser (`VITE_*` variables); the service role key is never in client code or the repo — `docs/adr/0001-react-spa-with-supabase.md`
- **Migrations:** `supabase/migrations/<timestamp>_<name>.sql`, forward-only (the CLI does not run down migrations); a matching rollback script goes in `supabase/rollbacks/`; verify with `supabase db reset` — `docs/adr/0003-postgres-enforces-invariants.md`
- **Tests:** unit and component tests colocated as `*.test.ts(x)` (Vitest + Testing Library); integration tests in `tests/integration/` sign in as two different businesses and check isolation and conflicts — `docs/adr/0003-postgres-enforces-invariants.md`
- **CI:** one GitHub Actions workflow: lint, build, unit tests, integration tests on local Supabase — `docs/adr/0001-react-spa-with-supabase.md`
- **UI / styling:** shadcn/ui components in `shared/ui`, Tailwind utilities — `docs/adr/0001-react-spa-with-supabase.md`

## Datastores

| Store | Engine | Accessed via | Notes |
|---|---|---|---|
| Application database | PostgreSQL (Supabase) | supabase-js through PostgREST and RPC | Demo data only; may be wiped |

## Frontend / UI foundation

- **Component library / design system:** shadcn/ui, generated into `src/shared/ui` (set the aliases in `components.json` to the FSD paths).
- **Design tokens:** CSS variables in the global stylesheet under `src/app/styles`, consumed by Tailwind.
- **Styling approach:** Tailwind CSS only. The exception is React Big Calendar's stylesheet, overridden to use the same tokens.
- **Shared primitives:** none yet; add shadcn components as features need them.
- **State / data-fetching:** TanStack Query for server state, React Hooks for local state.
- **Forms:** React Hook Form with Zod schemas.
- **Calendar:** React Big Calendar with the date-fns localizer.
- **Layout:** desktop only.
- **Closest UI precedent:** none yet.

## Where things live / closest precedents

- A new business object → `src/entities/<name>`; a new user action → `src/features/<verb-name>`; a new route → `src/pages/<name>`. No precedent exists yet.
- A new screen or UI component → composed from `src/shared/ui`.
- A schema change → a new migration, its rollback script, regenerated types, and an integration test for any new policy or constraint.

## Constraints & known tech-debt

- Weekends-only development: each slice ends deployed (`docs/idea-brief.md`).
- Only owners and administrators log in; no payments, notifications, group classes or CRM features.
- Public deployment is a labelled demo that may be wiped and asks people not to enter real data.
- Free Supabase projects pause when inactive; resume before showing the demo.
- Vercel needs a rewrite to `index.html` for client-side routes; its Hobby plan is non-commercial.
- Migrations reach Supabase Cloud with `supabase db push`, run by the owner; CI does not deploy the database.
- Scaffold needs `pnpm`, Docker and the Supabase CLI (added as a dev dependency).

## Open questions (decide in the spec, before data modelling)

- Does a booking keep its price, or follow the trainer's current rate?
- How do recurring series and single occurrences relate, including clashes?
- Which time zone does a studio use, and how does daylight saving affect recurring bookings?

## Reconciliation with the authored architecture doc

No authored architecture doc; this map is the current reference.
