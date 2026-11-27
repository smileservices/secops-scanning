# Implementation plan

This is the main queue of plans. As a section gets in focus, a more detailed
plan is created in [`wip.md`](wip.md) or a focused plan file. When a section is
completed, its plan is archived in [`done.md`](done.md) and removed from here.

The plan is refined with and approved by the project owner **before**
implementation starts — see the workflow rule in
[`../../../CLAUDE.md`](../../../CLAUDE.md). Progress and outcomes are recorded
per part in [`log.md`](../log.md); this file holds intent, `log.md` holds what
actually happened.

Milestones are sequential; parts within a milestone are the confirmation
checkpoints — after each part is implemented and logged, work pauses for the
owner's confirmation.

Status legend: `[ ]` planned · `[~]` in progress / awaiting confirmation ·
`[x]` done (logged) · `[!]` blocked / dropped.

---

## M1 — Foundations and the authorized dev target

- [ ] **Part 1 — Local stack.** Postgres, Redis, proxy, and the authorized
  Juice Shop target; `make up` / `make target` / `make reset`.
- [ ] **Part 2 — Domain skeleton.** Engagement / Target / Scope / Authorization
  entities + migrations; scope digest.
- [ ] **Part 3 — Config + secrets wiring.** Secret-manager abstraction; local
  `.env`; no secrets in code.

## M2 — Authorization-first + egress chokepoint

- [ ] **Part 1 — Authorization model.** Attestation, validity window, digest
  binding, lifecycle (`state-authorization`).
- [ ] **Part 2 — Egress proxy + Scope Engine.** Deny-by-default, private-range
  block, DNS pinning, reason codes (ADR-0002).
- [ ] **Part 3 — Negative tests.** Unauthorized scan refused; out-of-scope and
  private-range requests denied at egress.

## M3 — Crawl

- [ ] **Part 1 — Bounded crawler** through egress, rate budget, scope-aware.
- [ ] **Part 2 — Endpoint inventory** persisted per scan; resumable.

## M4 — Check catalogue (safe subset)

- [ ] **Part 1 — Catalogue format** with metadata (CWE, OWASP, severity,
  remediation, `destructive`, budget) and integrity check.
- [ ] **Part 2 — First checks:** security headers, cookie flags, TLS config,
  error-page/stack-trace leakage, open redirect.
- [ ] **Part 3 — Verification + observations.** Confirmation logic; unverified
  candidates become observations.

## M5 — Findings + evidence + triage

- [ ] **Part 1 — Findings/evidence store.** Append-only, redaction-at-write,
  content hashing, tenant scoping.
- [ ] **Part 2 — Finding lifecycle** (`state-finding`) with audit.
- [ ] **Part 3 — Report export** (JSON/HTML, redacted).

## M6 — Console

- [ ] **Part 1 — Dashboard** (`screen-dashboard`).
- [ ] **Part 2 — New target + authorization** (`screen-target-new`).
- [ ] **Part 3 — Scan detail** (`screen-scan-detail`).
- [ ] **Part 4 — Finding detail + triage** (`screen-finding-detail`).

## M7 — CI integration

- [ ] **Part 1 — Scoped CI tokens** and scan API.
- [ ] **Part 2 — Severity gate** + exit codes (`flow-ci-scan`).

## M8 — Hardening

- [ ] **Part 1 — SSRF/DNS-rebinding tests**, tenancy isolation tests.
- [ ] **Part 2 — Retention job** for evidence/audit.
- [ ] **Part 3 — Threat-model review** and guard audit.

---

## Open change requests

- None.

---

## Deferred / carried forward

- **Authenticated scanning (UC11)** — blocked by OQ-2 (credential storage
  model).
- **SPA/JS crawling (SP-05)** — may be deferred past v1.
- **Mutating/destructive checks** — require ADR-0004 amendment; out of v1.

---

## Cross-cutting / standing items

- **CI from day one**, not at the end: every guard that isn't executed decays.
- **Negative security tests are first-class** — they gate the build.
- **Logging discipline** — every landed part records what was verified vs merely
  written.
- **Docs stay in sync** — code that changes behaviour updates the matching doc
  in the same change.

---

## Completed

All completed work is archived in [`done.md`](done.md) with detail in
[`log.md`](../log.md). Do not re-plan it here.
