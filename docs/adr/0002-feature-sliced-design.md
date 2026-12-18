---
status: Accepted
date: "2026-12-18"
decider: "yevhenkorol"
---

# ADR-0002: Feature-Sliced Design

## Context

The application is frontend-heavy; its code needs clear ownership and one-way dependencies.

## Considered options

1. Feature-Sliced Design (chosen by the owner).
2. A flat folder-per-feature layout.

## Decision

Option 1, with layers `app`, `pages`, `widgets`, `features`, `entities`, `shared`. Imports go downward only, through each slice's `index.ts`. Steiger checks this in `pnpm lint`.

## Consequences

- Predictable placement for new code.
- More folders and ceremony than a small app strictly needs.
