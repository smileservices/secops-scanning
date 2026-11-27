# SECOPS — web application security scanner

SECOPS is a self-hosted, **authorization-first** dynamic application security
testing (DAST) scanner for web applications. It crawls an in-scope target, runs a
curated catalogue of safe, rate-limited checks, and reports **only verified
findings backed by reproducible evidence**. It exists so a small security team
can get repeatable web coverage — locally, on a schedule, and in CI — without
shipping a third party their attack surface.

This repository is **documented first, planned before it is built, and worked by
both humans and AI agents**. The layout is adapted for a security tool: the
scanner's safety contracts are specification, and its target is evidence.

## Working areas

| Path | Job | Question it answers |
|---|---|---|
| [`_DOCS/`](_DOCS/) | Specification, decisions, plans, logs | *What are we scanning for, and why?* |
| [`_DESIGN/`](_DESIGN/) | Visual/UX laboratory (Jinja2 catalogue) | *What does the scanner's console look like?* |
| [`_DEV/`](_DEV/) | Local stack + an authorized vulnerable target | *How do I run and test it locally?* |
| [`_TEST/`](_TEST/) | End-to-end suite (Playwright, real browser + API) | *Does it actually find the bug and refuse the out-of-scope one?* |

Everything is intent-first: docs carry the contract, plans carry the next step,
the log carries what actually happened, and agent instructions bind the workflow.

## Non-negotiable product rules

1. **No scan without a current authorization record.** A target cannot be
   scanned unless an authorization covers its scope and is still valid.
2. **Scope is enforced on the wire, not just in the scheduler.** The egress
   layer refuses any request to a host, path, or method outside the allow-list.
3. **Checks are non-destructive by default.** No payload may delete data, mutate
   business state beyond a reversible, documented artifact, or degrade the
   target's availability.
4. **A finding requires evidence.** No request/response proof, no finding — an
   unverified candidate is an *observation*, not a *finding*.
5. **Target credentials and evidence are secrets.** Encrypted at rest, never
   logged, never rendered into reports unredacted.

## Reading order

1. [`_DOCS/00-overview.md`](_DOCS/00-overview.md) — thesis and scope.
2. [`_DOCS/01-product/`](_DOCS/01-product/) — flows, states, sequences, screens.
3. [`_DOCS/02-architecture/`](_DOCS/02-architecture/) — boundaries, ADRs, threat model.
4. [`_DOCS/04-development/plan/queue.md`](_DOCS/04-development/plan/queue.md) — the approved plan.
5. [`_DOCS/04-development/log.md`](_DOCS/04-development/log.md) — where the build actually is.

## How work happens

The binding rules live in [`CLAUDE.md`](CLAUDE.md); the agent contract is in
[`AGENTS.md`](AGENTS.md). In short:

1. Plan with the owner until approved.
2. Write the plan into `_DOCS/04-development/plan/wip.md`.
3. Implement one part at a time.
4. Log what landed, verify it, update status, then **stop for confirmation**.

## Start locally

```sh
cd _DEV && cp .env.example .env && make up && make target
```

`make up` starts the scanner's dependencies; `make target` starts a deliberately
vulnerable OWASP Juice Shop instance that is **explicitly authorized for local
scanning**. Never point this tool at a system you do not own or have written
permission to test.

## Layout

```text
.
├── AGENTS.md              # agent instructions (entry point for AI agents)
├── CLAUDE.md              # hard workflow rules + project invariants
├── README.md              # this file
├── .github/workflows/     # CI
├── _DOCS/                 # specification, decisions, plans, logs
├── _DESIGN/               # design system + rendered screen catalogue
├── _DEV/                  # local scanner stack + authorized test target
└── _TEST/                 # Playwright end-to-end suite
```

## License

Add the project's license here.
