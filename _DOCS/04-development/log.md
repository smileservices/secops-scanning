# Development log

Running record of where the build actually is: what landed, what it cost, what
is deliberately not done yet. Newest first.

This is the **status** file. Intent lives in [`plan/queue.md`](plan/queue.md)
(the approved plan, per the `CLAUDE.md` workflow rule); decisions belong in
[ADRs](../03-architecture/decisions/); open go/no-go questions in
[`spikes.md`](../03-architecture/spikes.md). This file records the sequence and
what actually happened.

---

## 2026-11-27 — Catalogue, runbooks, compliance, validation (phases 3–7)

**State:** verified.

- **What changed.** Added 75 one-file tool entries under
  `01-catalogue/tools/`, plus `catalogue.md`, `profiles.md`, `excluded.md`, and
  `_tool-template.md`; wrote 10 profile runbooks, `host-setup`, and the
  Greenbone/Wazuh/Zeek tool runbooks; added authorization, RoE, data-handling,
  and licensing docs; added schedules, feed updates, runtime, deployment, and
  DevOps goal; added `scripts/validate_catalogue.py` and the scripts index;
  rewrote the architecture README, lab topology, ADRs, threat model, spikes, and
  plan/roadmap/done/tracker docs; updated `00-overview.md` and root `README.md`.
- **Verified.** `python3 scripts/validate_catalogue.py` → 75 tools,
  frontmatter and links valid (exit 0). Relative-link check over `_DOCS` → 0
  broken. Open questions: 1 non-blocker (lab target image).
- **Surprises / cost.** None.
- **Not done.** No tool has a logged local run yet; every entry is `proposed`.
  Milestones M5–M7 (first verified runs, scheduling/feeds, CI) remain.
- **Deviations from the plan.** Added a `source-code` profile and per-tool
  entries for the SAST/SCA tools to give them a runbook home.

---

## 2026-11-27 — Rename docs to catalogue/runbooks structure (phases 1–2)

**State:** verified.

- **What changed.** Renamed `01-product→01-catalogue`,
  `02-architecture→03-architecture`, `03-runtime→05-operations/runtime`, and
  `05-operations/runbooks→02-runbooks`; removed the diagram registry/templates
  and the `services/` + `infrastructure/` folders; added
  `03-architecture/lab-topology.md`; rewrote `_DOCS/AGENTS.md`,
  `01-catalogue/{AGENTS,README}.md`, `03-architecture/README.md`,
  `05-operations/README.md`, and `05-operations/runtime/README.md`; updated
  references in `00-overview.md`, `07-open_questions/index.md`, root `README.md`,
  `AGENTS.md`, and `CLAUDE.md`.
- **Verified.** Relative-link check over `_DOCS` reports 0 broken links; no stale
  `01-product`/`02-architecture`/`03-runtime` references outside the earlier
  historical log entry; `_DESIGN`, `_DEV`, and `_TEST` are byte-identical to
  `APP_TEMPLATE`.
- **Surprises / cost.** `git mv` failed because the index still held pre-reset
  paths, so plain `mv` was used. `_DESIGN`, `_DEV`, and `_TEST` were missing from
  the worktree and were re-copied from the template.
- **Not done.** Phases 3–7: catalogue summary/profiles/excluded and one file per
  tool; runbooks; compliance and operations docs; scripts index.
- **Deviations from the plan.** None material.

---

## 2026-11-27 — Reset documentation baseline to APP_TEMPLATE

**State:** verified.

- **What changed.** Replaced `_DOCS`, `_DESIGN`, `_DEV`, and `_TEST` with
  copies of `APP_TEMPLATE`; reset root `AGENTS.md` and `CLAUDE.md` to the
  template; rewrote `README.md`. Customized `_DOCS/00-overview.md`, added
  `_DOCS/01-product/core/tool-catalogue.md`, and linked it from
  `01-product/README.md` and `01-product/core/README.md`. The reset removed 42
  scanner-product documents (ADRs, flows, screens, states, sequences, services,
  infrastructure, compliance artefacts).
- **Verified.** `diff -rq` of `_DESIGN`, `_DEV`, and `_TEST` against the
  template is silent; `_DOCS` differs only in the four intended files; review of
  `git status --short` (49 deletions, 53 modifications, 8 untracked).
- **Surprises / cost.** None.
- **Not done.** Template placeholders in `AGENTS.md`, `CLAUDE.md`, and most of
  `_DOCS` are intentionally left for a later pass; no profiles or runbooks are
  written yet.
- **Deviations from the plan.** None.

---
