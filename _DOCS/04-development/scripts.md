# Scripts index

The code lives in the repo's [`scripts/`](../../scripts/) directory; this file
records what each script does and which runbook uses it. Do not paste script
bodies here.

| Script | Purpose | Used by | Inputs | Output |
|---|---|---|---|---|
| [`scripts/validate_catalogue.py`](../../scripts/validate_catalogue.py) | Validate tool frontmatter, `id`/filename parity, runbook paths, and catalogue rows | CI, local check | `_DOCS/01-catalogue/` | exit code + report |

## Conventions

- One job per script; no script does both scanning and reporting.
- Scripts write to `out/<profile>/` and never to `evidence/` directly.
- Scanner invocations take the target from a variable that the authorization
  check validates first.
- A script that runs a profile is referenced from that profile's runbook.
- `shellcheck` for shell, `python -m py_compile` for Python, before committing.

## Adding a script

1. Add the file under `scripts/`.
2. Add a row here with its runbook and output.
3. If it runs a scanner, reference it from the matching profile runbook.
