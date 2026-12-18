---
status: Accepted
date: "2026-12-18"
decider: "yevhenkorol"
---

# ADR-0003: PostgreSQL enforces tenant isolation and booking conflicts

## Context

Each business must see only its own data, and a room or trainer must never be double-booked. The client is untrusted and there is no application server.

## Considered options

1. RLS, constraints and SQL functions in PostgreSQL.
2. The same database rules plus Supabase Edge Functions for multi-step logic.
3. Checks in the client only (rejected: bypassable and racy).

## Decision

Option 1.

- RLS on every business-owned table; composite foreign keys including `business_id`.
- Exclusion constraints with `btree_gist` for room and trainer overlap, ignoring cancelled bookings.
- SQL functions, called by RPC, for atomic multi-row work.
- `uuid` keys from `gen_random_uuid()`.
- Supabase CLI migrations, forward-only, with rollback scripts kept in `supabase/rollbacks/`.
- Vitest integration tests against local Supabase cover policies and constraints.

## Consequences

- Rules hold under concurrency and cannot be bypassed from the browser.
- Some logic is written in SQL.
- Integration tests and local development need Docker.
