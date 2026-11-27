# Development log

Running record of where the build actually is: what landed, what it cost, what
is deliberately not done yet. Newest first.

This is the **status** file. Intent lives in [`plan/queue.md`](plan/queue.md)
(the approved plan, per the `CLAUDE.md` workflow rule); decisions belong in
[ADRs](../02-architecture/decisions/); open go/no-go questions in
[`spikes.md`](../02-architecture/spikes.md). This file records the sequence and
what actually happened.

---

## 2026-11-27 — Scaffold adapted for a web application scanner

**State:** `landed` (documentation + scaffold only; no scanner code).

- **What changed.**
  - Copied the generic documentation scaffold and specialised it for `SECOPS`,
    an authorization-first DAST scanner.
  - Wrote the product contract: 4 flows (onboard, run, triage, CI), 3 state
    machines (scan, finding, authorization), 2 sequences (scan orchestration,
    scope enforcement), and 4 screens.
  - Wrote architecture boundaries: API, orchestrator, worker, egress proxy,
    findings; ADRs 0001–0004 (authorization-first, egress scope enforcement,
    evidence-backed findings, non-destructive checks); scanner-specific threat
    model; 5 open spikes.
  - Rewrote security guards (G1–G31) around authorization, scope, SSRF,
    non-destructive checks, evidence, secrets, and tenancy.
  - Adapted `_DEV` (dependencies + an explicitly authorized Juice Shop target),
    `_TEST` (security/scanning/findings/platform specs incl. mandatory negative
    tests), and `_DESIGN` (four console screens).
  - Filled the central open-questions inventory (42 indexed entries) and the
    resolution plan.
- **Verified.** `python3 _DESIGN/build.py` — 6 pages rendered, internal-link
  check passed. A relative-markdown-link scan over the repo resolved every link.
  Diagram registry and OQ-id cross-references checked.
- **Surprises / cost.** The template assumed a generic CRUD app; the scanner's
  safety model (authorization → scope → egress → evidence) drove most of the
  rewriting. The open-questions pass surfaced 13 conceptual questions, several
  of which block M2/M3/M4.
- **Not done.** No application code, migrations, or real checks. All milestones
  in `plan/queue.md` are `[ ]` planned.
- **Deviations from the plan.** None — this is the initial scaffold; the first
  approved implementation plan will be written to `wip.md` when M1 starts.

---
