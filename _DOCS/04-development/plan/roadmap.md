# Roadmap

The path from current state to the next release. The roadmap is a summary; the
authoritative queue is [`queue.md`](queue.md).

## Where the project stands

The repository is a **documented, planned scaffold**: the product contract
(flows, states, sequences, screens), architecture boundaries, ADRs, threat model,
security guards, and the local authorized test target are defined. No scanner
code exists yet; implementation starts at M1 (`queue.md`).

## Milestones

| Milestone | Goal | Exit criteria | Status |
|---|---|---|---|
| `M1` | Foundations + authorized dev target | `make up && make target` runs; domain skeleton + migrations | `[ ]` |
| `M2` | Authorization-first + egress chokepoint | Egress denies out-of-scope/private by default; negative tests pass | `[ ]` |
| `M3` | Crawl | Bounded, scope-aware crawl persists an endpoint inventory | `[ ]` |
| `M4` | Safe check catalogue | Metadata'd checks + verification; observations separate | `[ ]` |
| `M5` | Findings + evidence + triage | Findings require evidence; lifecycle + export | `[ ]` |
| `M6` | Console | Four screens implemented against the docs | `[ ]` |
| `M7` | CI gate | Scoped tokens; deterministic severity gate | `[ ]` |
| `M8` | Hardening | SSRF/tenancy tests, retention, threat-model review | `[ ]` |

## Deployment gates

1. **Scope enforcement proven** — negative egress tests green. Blocks any deploy.
2. **Evidence redaction proven** — redaction failure withholds findings.
3. **Tenancy isolation proven** — cross-engagement access denied and tested.
4. **Authorization lifecycle proven** — expired/revoked blocks scans mid-run.

## Open work

- Bugs: [`bugs.md`](../bugs.md) — none.
- Changes: [`changes.md`](../changes.md) — none.
- Questions: [`07-open_questions/index.md`](../../07-open_questions/index.md) —
  see blocker count.

## Bottom line

Nothing is released until scope enforcement, evidence integrity, and tenant
isolation are implemented **and tested negatively**. Everything else is a
feature; those three are the product.
