# `SECOPS` — Overview

<!--
  The overview is the front door. Keep it short: thesis, why it matters,
  terminology, and the reading order. Details belong in the numbered folders.
-->

## Thesis

`SECOPS` is a **self-hosted, authorization-first web application security
scanner** (DAST). It crawls an authorized web target, runs a curated, versioned
catalogue of non-destructive checks, and reports **only verified findings** — each
one backed by a replayable request/response pair and actionable remediation. It
separates *discovery* (crawl), *execution* (checks), *proof* (evidence), and
*judgement* (triage) so that a finding is never an unsubstantiated guess and a
scan never becomes an unauthorized attack.

Core terms: **Target** is a web application defined by seed URLs, a scope, and an
authorization record. **Scope** is the allow-list beyond which no request may be
sent. **Authorization** is the time-bounded, owner-attested permission to scan.
**Scan** is one execution of a **scan profile**; a **check** emits candidates; a
**finding** is a verified, evidenced vulnerability. Services and boundaries: see
ADR-0001..0003 in [`02-architecture/decisions/`](02-architecture/decisions/).

## Why it matters

- **Trust is the product.** A scanner that touches an unauthorized host or
  reports a bug it cannot prove is worse than no scanner. Authorization-first
  (ADR-0001), egress-enforced scope (ADR-0002), and evidence-backed findings
  (ADR-0003) are the differentiators, not features.
- **Small teams need repeatable web coverage** without exporting their attack
  surface to a third party. Self-hosting keeps targets, credentials, and
  evidence on infrastructure the owner controls. See
  [`01-product/core/`](01-product/core/).
- **CI needs a trustworthy gate.** A pipeline fails on severity, not on a
  narrative. Findings carry machine-readable severity, CWE, and location so the
  gate is deterministic. See `flow-ci-scan`.
- **Known critical risk** — the scanner sits inside networks and holds target
  credentials, so it is itself a high-value pivot. Mitigation and residual risk
  live in [`02-architecture/threat-model.md`](02-architecture/threat-model.md).

## Reading order

| Section | What's in it |
|---|---|
| [01-product/](01-product/) | Use cases, personas, domain model, flows, states, sequences, screens |
| [02-architecture/](02-architecture/) | Components, service boundaries, ADRs, spikes, threat model |
| [03-runtime/](03-runtime/) | Environments, local dev, secrets, browser security headers |
| [04-development/](04-development/) | **Approved plan** (`plan/queue.md`) · **build status** (`log.md`) · standards · guards |
| [05-operations/](05-operations/) | Deployment and operations of the scanner itself |
| [06-compliance/](06-compliance/) | Authorization records, data inventory, retention, privacy |
| [07-open_questions/](07-open_questions/) | Every unresolved question in one inventory |

## How this documentation is used

1. Draw the product flow before the screen, the screen before the code.
2. Record a decision as an ADR before implementing it.
3. Keep `04-development/log.md` honest: landed, verified, deliberately not done.
4. When in doubt about scope or authorization, write less code and more spec.
5. Never implement a request path that the docs cannot point to an authorization
   and a scope-enforcement check for.
