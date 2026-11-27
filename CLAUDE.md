# CLAUDE.md — `SECOPS` invariants for AI-assisted coding

<!--
  This file holds the hard, non-negotiable rules. Replace the placeholder
  invariants below with the ones that matter for this project. The workflow
  section is intentionally generic and should stay: it is what keeps agent work
  aligned with the owner.
-->

`SECOPS` is a self-hosted web application security scanner that crawls an
authorized, in-scope target and reports evidence-backed vulnerabilities. Its
value proposition is **trust**: every request it sends is authorized and in
scope, and every finding it reports is reproducible. When generating or
modifying code in this repo, treat the following as hard constraints.

## Workflow (hard rule — plan first, confirm between parts)

**Never start writing code without an approved plan.** The cycle is:

1. **Plan** the work and **refine it with the project owner** in conversation
   until they approve it.
2. Write the approved plan into `_DOCS/04-development/plan/wip.md` (active work
   in progress), with milestones tracked in
   `_DOCS/04-development/plan/queue.md` and completed parts archived in
   `_DOCS/04-development/plan/done.md`. The plan files hold intent; they are
   updated when the plan changes, with the owner's agreement — never silently.
3. Implement **one part at a time**, exactly as planned. If reality forces a
   deviation, stop and renegotiate the plan first.
4. After each part: record what was actually done in
   `_DOCS/04-development/log.md` (what landed, what was verified vs merely
   written, surprises/cost, what is deliberately not done), mark the part's
   status in `wip.md`/`queue.md`, move completed items to `done.md`, and **stop
   — wait for the owner's confirmation before starting the next part.**

This applies to every session, including "small" changes that grow: if a task
turns out to need more than the current approved part, go back to step 1.

## Bug-fix workflow (trigger: "fix reported bugs")

Bug reports are tracked in `_DOCS/04-development/bugs.md`. When the owner says
**"fix reported bugs"**:

1. **Investigate** — read `bugs.md` and investigate every listed bug in the
   codebase.
2. **Plan** — write the investigation findings and fix plan into
   `_DOCS/04-development/plan/wip.md`.
3. **Track** — record each bug's progress and status in `bugs.md`, showing the
   status inline (`[ ] open`, `[~] in progress`, `[x] fixed`, `[!] blocked`).
4. **Stop** — wait for the owner's confirmation before writing any fix code.
5. **Archive** — once fixed, move the work from `wip.md` to
   `_DOCS/04-development/plan/done.md`.

This is the plan-first cycle applied to bugs; the same confirmation gate and
logging rules apply. A **scope or authorization defect is P0** and bypasses
normal batching: report it immediately, do not exploit it further, and add a
regression test before the fix lands.

## Change-request workflow (trigger: "implement changes")

Minor change requests are tracked in `_DOCS/04-development/changes.md`. When
the owner says **"implement changes"** (or points you at `changes.md`):

1. **Classify** each listed change:
   - **Design-related** — anything that changes a layout, copy, or interaction
     → **work in `_DESIGN` first**: update the rendering and the matching
     `_DOCS` screen/flow doc, get them reviewed, and only then implement the
     production frontend against them.
   - **Anything else** — backend, behaviour, or other non-visual work →
     **analyze and plan first**: investigate the code and write findings + plan
     into `_DOCS/04-development/plan/wip.md`.
2. **Track** — record each change's progress and status in `changes.md`
   (`[ ] open`, `[~] in progress`, `[x] done`, `[!] blocked`).
3. **Stop** — wait for the owner's confirmation before implementing (and, for
   design-related changes, before leaving `_DESIGN` for the code).
4. **Archive** — once done, move the work from `wip.md` to
   `_DOCS/04-development/plan/done.md`.

## Terminology (be specific, no euphemisms)

Define the project's load-bearing nouns here. Keep one term per concept and use
it everywhere — code, docs, tests, and UI copy.

- **Target** — a web application defined by seed URLs, an allowed scope, and an
  authorization record. A target is never scanned "because it exists".
- **Scope** — the explicit allow-list of schemes, hosts, ports, paths, and HTTP
  methods a scan may touch. Out of scope means *never requested*.
- **Authorization** — an owner-attested, time-bounded record permitting scans
  of a target within a scope. No active authorization ⇒ no scan.
- **Scan** — one execution of a scan profile against a target (a state machine,
  see `state-scan`).
- **Scan profile** — a named, versioned bundle of checks + crawl policy + rate
  limits + authentication method.
- **Check (aka rule)** — a versioned, parameterized test that emits zero or more
  *candidates*. Checks are non-destructive and rate-limited.
- **Finding** — a *verified* vulnerability instance with severity, location,
  remediation, and stored evidence. An unverified candidate is an
  **observation**, not a finding.
- **Evidence** — the sanitized request/response pair (or diff) that proves a
  finding.
- **Tenant / engagement** — the isolation boundary: a client project that owns
  targets, scans, findings, and credentials.

## Read first

- `_DOCS/04-development/plan/wip.md` & `queue.md` — **the approved plan & work
  queue**. Work outside the plan is a workflow violation.
- `_DOCS/04-development/log.md` — **where the build currently is**: what
  landed, what is deliberately stubbed, what must not ship as-is.
- `_DOCS/00-overview.md` → then the numbered docs in order.
- `_DOCS/02-architecture/decisions/` — the stack and boundary decisions.
- `_DOCS/04-development/security-guards.md` — enforceable rules.
- `_DOCS/07-open_questions/index.md` — every unresolved question.

## Hard invariants (never violate, never "temporarily" bypass)

1. **No authorization, no request.** Every outbound request to a target is
   gated by a valid authorization record and a check that the URL is in scope.
2. **Scope is enforced where the socket is opened**, not only by the scheduler
   that enqueues work. A sub-check cannot widen scope.
3. **Non-destructive by default.** No check may delete or corrupt target data,
   change passwords, or intentionally degrade availability. Any mutating check
   requires an ADR, an explicit opt-in, and a documented reversible artifact.
4. **Evidence or it did not happen.** A finding requires stored, replayable
   evidence; the report must never claim an impact it cannot show.
5. **Secrets stay secret.** Target credentials, session cookies, and bearer
   tokens are encrypted at rest, redacted in logs and evidence, and never
   returned to a caller that does not own the engagement.
6. **No SSRF pivot.** The scanner must not be usable to reach loopback,
   link-local, metadata endpoints, or private ranges unless the target was
   explicitly authorized for that address. Deny by default.
7. **Tenant isolation.** No query, cache key, queue message, or report may
   cross an engagement boundary.
8. **Append-only evidence and audit.** Findings, evidence, and audit records are
   immutable; corrections are new records.
9. **Never log request bodies, cookies, or credentials** at any level. Log
   method, host, status, and timing only.
10. **New personal-data or target-data columns require a data-inventory entry**
    in `_DOCS/06-compliance/` in the same change.

## Code placement

- Domain logic (targets, scope, scans, checks, findings) lives in domain
  packages; HTTP/UI handlers stay thin.
- The **egress client** is the only component allowed to open connections to a
  target. Crawler, checks, and reporter must call it; they never use a raw HTTP
  client against a target.
- Adapters (database, queue, object storage, secret manager) sit behind
  interfaces and are injected at wiring time.
- Schema changes go through the versioned migration tool only.
- Checks live in a versioned catalogue with explicit metadata (CWE, OWASP,
  severity, remediation); a check without metadata does not ship.

## When unsure

If a change touches **authorization, scope, egress, credentials, evidence, or
tenant isolation**, stop, check the docs above, and prefer writing/updating an
ADR in `_DOCS/02-architecture/decisions/` over guessing.
