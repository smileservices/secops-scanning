# `01-catalogue` — agent instructions

This directory defines **what** SECOPS runs: the tool inventory, the profiles
that bundle tools for a goal, and the reasons a tool is included or excluded.

## Reading order

1. `catalogue.md` — the registry of every tool, grouped by capability.
2. `tools/<category>/<slug>.md` — the canonical entry for one tool.
3. `profiles.md` — named bundles of tools for a scanning goal.
4. `excluded.md` — tools considered and rejected, with the reason.

## Rules

- **One tool, one file.** No tool is described in two places; the summary table
  links to its file.
- Every tool entry carries, at minimum: `capability`, `licence`, `self_hosted`,
  `intrusive`, `install`, `runbook`, `status`, `updated`.
- **No commands in tool files.** Installation and invocation live in
  `../02-runbooks/`; the tool entry links to the runbook.
- A tool is `verified` only after it has been installed and run locally against
  an authorized target, with the run recorded in `../04-development/log.md`.
- **Intrusive tools** (`intrusive: true`, under `tools/validation/`) are
  excluded from default profiles and require explicit authorization.
- Prefer open source and self-hosted; commercial entries are reference or
  free-tier only.

## Adding a tool

1. Create `tools/<category>/<slug>.md` from the entry contract in `README.md`.
2. Fill the frontmatter and the body.
3. Add a row to `catalogue.md`.
4. Link or create the runbook in `../02-runbooks/`.
5. If intrusive, confirm the rule in
   `../06-compliance/rules-of-engagement.md`.

## Open questions

Open questions originating here are mirrored centrally in
[`../07-open_questions/index.md`](../07-open_questions/index.md). Resolve them
in the source doc and the index in the same change; see
[`../AGENTS.md`](../AGENTS.md) for the full directive.
