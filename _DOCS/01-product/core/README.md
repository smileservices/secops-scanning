# core — product definition

The product-level definition of `SECOPS`: who it serves, what job it does, the
scanning model, and the canonical use cases the flows implement.

## Contents

| File | Purpose |
|---|---|
| `features.md` | Feature/use-case catalogue (UC1…) with scope and status |
| `stakeholders.md` | Actors, roles, and what each needs |
| `scanner-model.md` | The target/scope/authorization/scan/finding domain model and terminology |
| `user_flows.md` | Canonical end-to-end journeys, indexed to diagrams |
| `audit/overview.md` | Audit-facing behaviour: who scanned what, when, with what proof |

## Rules

- Every feature maps to at least one flow diagram in `../diagrams/flows/`.
- Every term used here is defined once and reused everywhere.
- Scope changes are recorded with a date and an owner decision, not edited
  silently.
- A feature that sends requests to a target must name the authorization check
  and the scope-enforcement point it relies on.

## Open questions

- [ ] Do we support authenticated scanning in v1, or only unauthenticated
  coverage? → tracked as a blocker in `07-open_questions/index.md`.

Mirror every open question in
[`../../07-open_questions/index.md`](../../07-open_questions/index.md).
