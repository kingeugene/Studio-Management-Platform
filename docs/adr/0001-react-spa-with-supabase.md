---
status: Accepted
date: "2026-12-18"
decider: "yevhenkorol"
---

# ADR-0001: React SPA with Supabase and no application server

## Context

A single developer with weekends only, experienced in frontend, wants a multi-business scheduling demo with the backend kept as simple as possible (`docs/idea-brief.md`).

## Considered options

1. React, TypeScript and Vite SPA talking to Supabase.
2. SPA with a dedicated NestJS (or other) backend.

## Decision

Option 1, in a single repository: React, TypeScript, Vite, React Router, TanStack Query, supabase-js, Supabase Auth, shadcn/ui, Tailwind CSS, React Big Calendar, React Hook Form, Zod and date-fns. Hosted on Vercel and Supabase Cloud. Tooling: pnpm, ESLint, Prettier, Steiger, Vitest, GitHub Actions.

## Consequences

- No server to write, deploy or secure.
- The browser talks to the database API, so authorization and invariants must live in the database (ADR-0003).
- Moving to a custom backend later means rewriting data access and possibly auth.
