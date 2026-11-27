# SECOPS — Overview

<!--
  The overview is the front door. Keep it short: thesis, why it matters,
  terminology, and the reading order. Details belong in the numbered folders.
-->

## Thesis

SECOPS is a **curated, self-hosted catalogue of open-source security scanning
tools, guides, and scripts**. It does not ship a single product or send scan data
to a third party: it documents how to install each tool locally, how to run it
against an authorized target, and how to keep reproducible evidence from its
output. Tools are grouped by the capability they provide — network vulnerability
scanning, web application scanning, container/SBOM analysis, cloud and
Kubernetes posture, SAST/SCA, host auditing, and network monitoring — so a small
team can assemble a local scanning profile without a commercial suite.

Core terms: a **tool** is one installable scanner or analyser; a **profile** is a
named combination of tools that answers one scanning goal (for example network
exposure or container supply chain); a **runbook** is the step-by-step local
install/run procedure; a **script** wraps a tool for repeatable runs; **evidence**
is the output a run leaves behind, with its provenance. The catalogue lives in
[`01-catalogue/catalogue.md`](01-catalogue/catalogue.md).

## Why it matters

- **Self-hosted by default** — targets, credentials, and scan output stay on
  infrastructure the owner controls. No SaaS scanner sees the attack surface.
- **Open source first** — every catalogue entry states its licence and install
  path; commercial tools such as Tenable/Nessus appear only as reference or
  free-tier options, never as the default. See
  [`01-catalogue/`](01-catalogue/).
- **Reproducible runs** — a profile plus its runbook must reproduce the same
  invocation locally or in CI; a tool that cannot be installed and run from its
  documented steps is not part of the catalogue.
- **Authorized-only scanning** — no target is scanned without written
  authorization. Exploit and validation tools are clearly separated from safe,
  read-only scanners. See [`03-architecture/threat-model.md`](03-architecture/threat-model.md).
- **Known critical risk** — many of these tools are powerful and some are
  intrusive. The enforceable guardrails live in
  [`04-development/security-guards.md`](04-development/security-guards.md).

## Reading order

| Section | What's in it |
|---|---|
| [01-catalogue/](01-catalogue/) | Tool inventory, profiles, excluded tools |
| [02-runbooks/](02-runbooks/) | Install/run procedures per tool or profile |
| [03-architecture/](03-architecture/) | Lab topology, ADRs, spikes, threat model |
| [04-development/](04-development/) | **Approved plan** (`plan/queue.md`) · **build status** (`log.md`) · scripts · standards · guards |
| [05-operations/](05-operations/) | Runtime, deployment, schedules, feed updates |
| [06-compliance/](06-compliance/) | Authorization records, rules of engagement, data handling, licensing |
| [07-open_questions/](07-open_questions/) | Every unresolved question in one inventory |

## How this catalogue is used

1. Pick the capability you need in
   [`01-catalogue/catalogue.md`](01-catalogue/catalogue.md).
2. Confirm you are authorized to scan the target before installing or running
   anything intrusive.
3. Follow or write the tool's runbook; pin the version and the invocation.
4. Store the run's output as evidence and record what was verified.
5. Keep `04-development/log.md` honest: landed, verified, deliberately not run.
