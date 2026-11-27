# Development standards

Conventions for the docs, runbooks, and scripts in this repository.

## Documentation

- **One owner per fact.** Tool metadata in `01-catalogue/tools/<slug>.md`,
  commands in `02-runbooks/`, rationale in `03-architecture/decisions/`,
  permission in `06-compliance/authorization-records.md`. Link, do not copy.
- Every tool entry carries the frontmatter contract from
  `01-catalogue/README.md`.
- A runbook section uses the headings in `02-runbooks/_template.md`; do not
  invent a new shape.
- A doc that describes a tool or procedure must link to the tool entry and the
  catalogue.

## Scripts

- Bash: `#!/usr/bin/env bash`, `set -euo pipefail`, quote variables.
- Python: 3.11+, standard library first; no secrets in code or output.
- One job per script; scanners write to `out/<profile>/`, never to `evidence/`.
- Pin tool versions; record the tested version in the runbook.

## Review rules

- A change touching authorization, egress, credentials, or evidence references
  the relevant doc and gets a second look.
- A change to an architecture invariant requires an ADR first.
- A new tool needs a licence, a safety class, a runbook, and a catalogue row in
  the same change.

## Planning and workflow

- Active work and intent are tracked in `plan/`:
  - `queue.md`: the milestone queue.
  - `wip.md`: the active detailed plan.
  - `done.md`: completed plan archives.
- Actual outcomes, verification, and deviations are logged in [`log.md`](log.md).
- No code or runbook is written without an approved plan.

## Checks

Run before declaring work done:

```sh
python3 scripts/validate_catalogue.py
# optional: markdown link check over _DOCS
# optional: shellcheck scripts/*.sh, python3 -m py_compile scripts/*.py
```

- Frontmatter and links must pass `validate_catalogue.py`.
- A runbook is `draft` until it has been executed end to end against an
  authorized target.
- Test data is synthetic; never copy production scan output into a fixture.
