# Studio management platform

React SPA (Vite, TypeScript) on Supabase. No application server. Desktop only.
Source of truth for the decisions: `docs/architecture-map.md` and `docs/adr/`.

## Commands

| Command                  | Does                                                                   |
| ------------------------ | ---------------------------------------------------------------------- |
| `pnpm dev`               | Dev server                                                             |
| `pnpm build`             | Type check and Vite build                                              |
| `pnpm test`              | Vitest unit and component tests                                        |
| `pnpm test:integration`  | Vitest against local Supabase (needs Docker and `pnpm supabase start`) |
| `pnpm lint`              | ESLint, Steiger, Prettier check                                        |
| `pnpm supabase db reset` | Re-apply all migrations from zero                                      |
| `pnpm db:types`          | Regenerate database types                                              |

## Conventions

- **Structure:** Feature-Sliced Design: `src/{app,pages,widgets,features,entities,shared}`. A layer imports only from layers below it; a slice is imported only through its `index.ts`.
- **Where things go:** business object → `src/entities/<name>`; user action → `src/features/<verb-name>`; route → `src/pages/<name>`, registered in `src/app/router`.
- **Data access:** one Supabase client in `shared/api`. Queries and mutations are TanStack Query hooks in the owning slice's `api` segment. Components do not call Supabase directly.
- **Types:** `shared/api/database.types.ts` is generated, never hand-written.
- **Errors:** query and mutation functions throw on a Supabase `error`; known Postgres codes map to user messages (`23P01` = overlapping booking); forms show validation errors inline.
- **IDs:** `uuid` primary keys, `default gen_random_uuid()`.
- **Tenancy:** every business-owned table has `business_id`, RLS enabled and membership-based policies. References between tables use composite foreign keys that include `business_id`.
- **Booking conflicts:** exclusion constraints (`btree_gist`) on room + time range and trainer + time range, ignoring cancelled bookings; times are `timestamptz`.
- **Server logic:** SQL functions called by RPC for multi-row atomic work; `security invoker` by default, `security definer` only where required, with `set search_path = ''`. No Edge Functions.
- **Secrets:** only the Supabase URL and public anon key reach the browser (`VITE_*`). The service role key is never in client code or the repo.
- **Migrations:** `supabase/migrations/<timestamp>_<name>.sql`, forward-only, with a matching script in `supabase/rollbacks/`. Verify with `supabase db reset`.
- **Schema change checklist:** migration, rollback script, regenerated types, integration test for every new policy or constraint.
- **Tests:** unit and component tests colocated as `*.test.ts(x)` (Vitest + Testing Library). Integration tests in `tests/integration/` sign in as two different businesses and check isolation and conflicts.
- **UI:** shadcn/ui components in `shared/ui`, Tailwind utilities only (exception: React Big Calendar's stylesheet, overridden to the same tokens). Tokens are CSS variables in `src/app/styles`. Forms use React Hook Form + Zod.
- **Deploy:** Vercel (SPA rewrite in `vercel.json`); the owner runs `supabase db push`. CI does not deploy the database.
