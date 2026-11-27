# SECOPS — self-hosted security tooling

SECOPS is a curated collection of **existing open-source security tools**, the
**guides** that explain how to install and run them locally, and the **scripts**
that make runs repeatable. It is not a scanner product: it is the catalogue,
runbooks, and guardrails for assembling a local scanning stack without shipping
an attack surface to a third party.

The inventory is in
[`_DOCS/01-catalogue/catalogue.md`](_DOCS/01-catalogue/catalogue.md),
grouped by the Tenable capability each tool replaces (network vulnerability
scanning, web scanning, container/SBOM, cloud/Kubernetes, SAST/SCA, host
auditing, network monitoring, recon, validation).

> **Authorize first.** Never run any of these tools against a system you do not
> own or have written permission to test. Intrusive and exploit tools are marked
> and kept separate from safe, read-only scanners.

## Working areas

| Path | Job | Question it answers |
|---|---|---|
| [`_DOCS/`](_DOCS/) | Catalogue, decisions, plans, logs | *Which tool, and how do we run it?* |
| [`_DESIGN/`](_DESIGN/) | Visual/UX laboratory (Jinja2 catalogue) | *What does the output / console look like?* |
| [`_DEV/`](_DEV/) | Local environment (compose, proxy, config, seed) | *How do I run a profile locally?* |
| [`_TEST/`](_TEST/) | End-to-end suite (Playwright against `_DEV`) | *Does the assembled profile work end to end?* |

Everything is intent-first: docs carry the contract, plans carry the next step,
the log carries what actually happened, and agent instructions bind the workflow.

## Reading order

1. [`_DOCS/00-overview.md`](_DOCS/00-overview.md) — thesis and scope.
2. [`_DOCS/01-catalogue/catalogue.md`](_DOCS/01-catalogue/catalogue.md) — the tools.
3. [`_DOCS/04-development/plan/queue.md`](_DOCS/04-development/plan/queue.md) — the approved plan.
4. [`_DOCS/04-development/log.md`](_DOCS/04-development/log.md) — what actually runs today.

## How work happens

The binding rules live in [`CLAUDE.md`](CLAUDE.md); the agent contract is in
[`AGENTS.md`](AGENTS.md). In short:

1. Plan with the owner until approved.
2. Write the plan into `_DOCS/04-development/plan/wip.md`.
3. Implement one part at a time.
4. Log what landed, verify it, update status, then **stop for confirmation**.

## Layout

```text
.
├── AGENTS.md              # agent instructions (entry point for AI agents)
├── CLAUDE.md              # hard workflow rules + project invariants
├── README.md              # this file
├── .github/workflows/     # CI
├── _DOCS/                 # catalogue, specification, decisions, plans, logs
├── _DESIGN/               # design system + rendered catalogue
├── _DEV/                  # local stack for running profiles
└── _TEST/                 # Playwright end-to-end suite
```

## Licence

Add the project's license here. Each catalogued tool keeps its own licence; see
the catalogue for the version-pinned terms.
