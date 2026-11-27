# `_DOCS` — agent instructions

This directory is the specification of intent for the project: which tooling we
run, how it is installed and operated, and under what authorization. Read it
before proposing or writing code, a profile, or a runbook.

## Reading order

1. `00-overview.md` — what the project is and the order to read the rest.
2. The numbered folder that owns your task (`01-catalogue`, `02-runbooks`,
   `03-architecture`, `04-development`, `05-operations`, `06-compliance`).
3. `01-catalogue/catalogue.md` — the tool registry. Start here for "which tool".
4. `04-development/plan/wip.md` + `queue.md` — the approved plan.
5. `04-development/log.md` — what actually runs today.

## What each folder authorises you to assume

- **`01-catalogue/`** — which tools are in scope: capability, licence, safety
  class, and status. One file per tool under `tools/`.
- **`02-runbooks/`** — the install/run procedure. Commands live here, not in the
  catalogue.
- **`03-architecture/`** — lab topology, ADRs, spikes, threat model. An accepted
  ADR is binding until superseded by a newer ADR.
- **`04-development/`** — scripts, plans, log, standards, guards.
- **`05-operations/`** — runtime environments, deployment, schedules, feed
  updates.
- **`06-compliance/`** — authorization records, rules of engagement, data
  handling, licensing.

## Ground rules

- **Docs are the source of truth for intent, not for current code.** If code and
  a doc disagree, say so explicitly rather than silently picking one.
- **One owner per fact.** Tool metadata lives in `01-catalogue/tools/<slug>.md`,
  commands in `02-runbooks/`, rationale in `03-architecture/decisions/`, and
  permission in `06-compliance/authorization-records.md`. Link; do not duplicate.
- **Never delete an Open question** to make a task look finished.
- **Never add a tool without an install path, a licence, and a safety class.**
- **Intrusive tools stay out of default profiles.**
- Keep `id` values unique repo-wide and cross-references bidirectional.

## Open questions are tracked centrally (STRONG directive)

- Every open question in this tree — Open questions sections, Deferred
  sections, unresolved `[ ]` decision items, `TBD`s, and open spikes — must be
  mirrored in `07-open_questions/index.md`, organized by the file path it
  refers to, each tagged `blocker` or `non-blocker`.
- `07-open_questions/plan.md` holds the plan for addressing them. When a
  question is resolved, update the source doc (flip `[x]`, changelog row,
  version) **and** the index in the same change — never one without the other.
- Adding a new open question requires adding it to the index in the same change.
- Tagging rule: `blocker` = must be resolved before the referenced surface can
  be implemented/promoted, or before a named milestone/launch can proceed;
  `non-blocker` = deferred detail or follow-up.
- Implementation work items in `04-development/plan/queue.md` are tasks, not
  questions — do not mirror them here.

## Plan and status files

- `04-development/plan/queue.md` — the approved queue of milestones.
- `04-development/plan/wip.md` — the single active detailed plan.
- `04-development/plan/done.md` — archived completed plans.
- `04-development/log.md` — what actually happened, newest first.
- `04-development/bugs.md` / `changes.md` — trackers for owner reports.

The binding process is in [`../CLAUDE.md`](../CLAUDE.md).
