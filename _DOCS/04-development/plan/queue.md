# Implementation plan

This is the main queue of plans. As a section gets in focus, a more detailed
plan is created in [`wip.md`](wip.md) or a focused plan file. When a section is
completed, its plan is archived in [`done.md`](done.md) and removed from here.

The plan is refined with and approved by the project owner **before**
implementation starts — see the workflow rule in
[`../../../CLAUDE.md`](../../../CLAUDE.md). Progress and outcomes are recorded
per part in [`log.md`](../log.md); this file holds intent, `log.md` holds what
actually happened.

Status legend: `[ ]` planned · `[~]` in progress / awaiting confirmation ·
`[x]` done (logged) · `[!]` blocked / dropped.

---

## M1 — Catalogue structure `[x]`

- [x] **Part 1 — Folder restructure.** Rename to `01-catalogue`,
  `02-runbooks`, `03-architecture`; remove diagram/services scaffolding.
- [x] **Part 2 — One file per tool.** 75 entries under `tools/<category>/`,
  plus `catalogue.md`, `profiles.md`, and `excluded.md`.

## M2 — Runbooks `[x]`

- [x] **Part 1 — Host and profile runbooks.** `host-setup` + 10 profile
  runbooks with install/run/verify/evidence/cleanup.
- [x] **Part 2 — Complex tool runbooks.** Greenbone CE, Wazuh, Zeek.

## M3 — Compliance and operations `[x]`

- [x] **Part 1 — Authorization and RoE.** Records, rules of engagement, data
  handling, licensing.
- [x] **Part 2 — Runtime and schedules.** Scan-host runtime, schedules, feed
  updates, deployment.

## M4 — Validation `[x]`

- [x] **Part 1 — Catalogue validator.** `scripts/validate_catalogue.py` checks
  frontmatter, `id`/filename parity, runbook paths, and catalogue rows.

## M5 — First verified runs `[ ]`

- [ ] **Part 1 — Starter stack.** Install Greenbone CE, DefectDojo, Nuclei,
  Trivy, ZAP, and Prowler on the lab host.
- [ ] **Part 2 — Run each profile** against the authorized lab target and store
  evidence.
- [ ] **Part 3 — Mark tools `verified`** in their entries and log versions.

## M6 — Scheduling and feeds `[ ]`

- [ ] **Part 1 — `scripts/run-profile.sh`.** Wrapper that checks the
  authorization record before invoking a profile.
- [ ] **Part 2 — Cron + feed updates.** Wire the schedules and record the last
  successful feed date.

## M7 — CI `[ ]`

- [ ] **Part 1 — Run `validate_catalogue.py`** on pull requests.
- [ ] **Part 2 — Markdown link check** over `_DOCS`.
- [ ] **Part 3 — `source-code` profile** on the repository itself.

---

## Open change requests

- None.

---

## Deferred / carried forward

- **Authenticated scans** — need a credential-handling model first; tracked in
  `06-compliance/data-handling.md`.
- **Web console** — deliberately out of scope; the docs are the interface.
- **OT/ICS scanning** — no maintained OSS entry yet; revisit before adding.

---

## Cross-cutting / standing items

- **CI from day one**, not at the end: every guard that isn't executed decays.
- **Logging discipline** — every landed part records what was verified vs merely
  written.
- **Docs stay in sync** — a tool change updates its entry, runbook, and
  catalogue row in the same change.

---

## Completed

All completed work is archived in [`done.md`](done.md) with detail in
[`log.md`](../log.md). Do not re-plan it here.
