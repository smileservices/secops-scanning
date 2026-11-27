# Completed plans

Reference plan with done points. Newest first.

## Catalogue and runbooks restructure (phases 1–7) `[x]`

**Done `2026-11-27`.** Archived from [`wip.md`](wip.md).

- **Problem.** The `_DOCS` tree was an application-build template: product
  flows, screens, services, and a DAST product narrative. It did not describe a
  curated, self-hosted tool catalogue.
- **Change.** Renamed the docs to `01-catalogue`, `02-runbooks`,
  `03-architecture`; created 75 one-file tool entries, `catalogue.md`,
  `profiles.md`, and `excluded.md`; wrote 10 profile runbooks plus host setup and
  three complex-tool runbooks; added authorization, RoE, data-handling, and
  licensing docs; added schedules, feed updates, and runtime/deployment docs;
  added `scripts/validate_catalogue.py`.
- **Tests.** `python3 scripts/validate_catalogue.py` — 75 tools, frontmatter and
  links valid. Relative-link check over `_DOCS` — 0 broken.
- **Verified.** Validator exit 0; architecture/plan/threat-model/ADR docs aligned
  to the catalogue.
- **Not done.** No tool has a logged local run yet; every entry is `proposed`.
  Scheduling, feed automation, and CI are milestone M5–M7.
