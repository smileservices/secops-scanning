# Open Questions — Index

Every open question in `_DOCS` is tracked here, organized by the file path it
refers to. This is the single source of truth for what is unresolved; the source
docs carry the detail, this file carries the inventory and the
blocker/non-blocker tag.

**Tags:** `blocker` = must be resolved before the referenced doc/flow can be
implemented or promoted, or before a named milestone/launch can proceed.
`non-blocker` = deferred detail, config pinning, or a follow-up that does not
block the referenced surface.

**Scope:** includes Open questions sections, Deferred sections, unresolved
`[ ]` decision items, `TBD`s, and open spikes in `01-product`,
`02-architecture`, and `06-compliance`. Implementation work items tracked in
`04-development/plan/queue.md` (and operations tasks in `05-operations/plans/`)
are tasks, not questions, and are excluded by design. Template placeholders
(`templates/*.md`) are excluded.

**Counts:** 19 blockers · 23 non-blockers · 42 total (2026-11-27). Counts are of
indexed entries, including the same underlying question when it appears in more
than one source doc.

---

## `_DOCS/01-product/core/README.md`

- [blocker] **Authenticated scanning in v1?** (OQ-2) — if yes, a target-credential
  storage/injection model must be decided first. Source: *Open questions*.

## `_DOCS/01-product/core/features.md`

- [blocker] **UC11 authenticated scanning is blocked** (OQ-2) — cannot be planned
  until the credential model is decided. Source: *feature table*.

## `_DOCS/01-product/core/audit/overview.md`

- [blocker] **Authorization artifact format** (OQ-1) — signed token, DNS proof, or
  both; decides what the audit trail must retain. Source: *Open questions*.

## `_DOCS/01-product/diagrams/flows/onboard-target.flow.md`

- [blocker] **Authorization attestation format** (OQ-1) — signed record vs DNS TXT
  proof. Source: *Open questions*.
- [non-blocker] **Repeat connectivity probes for unverified targets** (OQ-16) —
  rate/limits for repeated reachability checks. Source: *Open questions*.

## `_DOCS/01-product/diagrams/flows/run-scan.flow.md`

- [blocker] **Default concurrency and rate budget per host** (OQ-4) — required
  before the worker can run safely. Source: *Open questions*.
- [non-blocker] **Partial findings visible before completion?** (OQ-17) — UI/API
  streaming decision. Source: *Open questions*.

## `_DOCS/01-product/diagrams/flows/triage-finding.flow.md`

- [non-blocker] **Finding fingerprint / dedupe strategy** (OQ-5) — merge findings
  across scans. Source: *Open questions*.
- [non-blocker] **Accepted-risk auto-expiry** (OQ-18) — whether and when accepted
  risk re-opens. Source: *Open questions*.

## `_DOCS/01-product/diagrams/flows/ci-scan.flow.md`

- [non-blocker] **Synchronous wait vs webhook completion** (OQ-6) — CI ergonomics.
  Source: *Open questions*.

## `_DOCS/01-product/diagrams/states/scan.state.md`

- [non-blocker] **Is `Paused` a distinct UI state?** (OQ-15) — or folded into
  Running. Source: *Open questions*.

## `_DOCS/01-product/diagrams/states/finding.state.md`

- [non-blocker] **Dedupe/fingerprint** (OQ-5). Source: *Open questions*.
- [non-blocker] **Auto-expiry behaviour for accepted risk** (OQ-18). Source:
  *Open questions*.

## `_DOCS/01-product/diagrams/states/authorization.state.md`

- [blocker] **Maximum allowed validity window** (OQ-1) — bounds how long a scan is
  permitted. Source: *Open questions*.
- [non-blocker] **Revocation requires a reason string?** (OQ-19). Source:
  *Open questions*.

## `_DOCS/01-product/diagrams/sequences/scan-orchestration.sequence.md`

- [blocker] **Queue technology and delivery semantics** (OQ-7) — at-least-once,
  idempotency, resume. Source: *Open questions*.
- [non-blocker] **Webhook vs polling for CI** (OQ-6). Source: *Open questions*.

## `_DOCS/01-product/diagrams/sequences/scope-enforcement.sequence.md`

- [blocker] **DNS-rebinding protection details** (OQ-3) — resolve-then-pin. Source:
  *Open questions*.
- [blocker] **Egress as sidecar vs standalone unit** (OQ-3) — deployment shape of
  the scope chokepoint. Source: *Open questions*.

## `_DOCS/01-product/diagrams/screens/dashboard.screen.md`

- [non-blocker] **Show observations on the dashboard?** (OQ-14) — or findings only.
  Source: *Open questions*.

## `_DOCS/01-product/diagrams/screens/target-new.screen.md`

- [blocker] **Authorization artifact format** (OQ-1). Source: *Open questions*.

## `_DOCS/01-product/diagrams/screens/scan-detail.screen.md`

- [non-blocker] **Are observations visible to developers?** (OQ-14). Source:
  *Open questions*.

## `_DOCS/01-product/diagrams/screens/finding-detail.screen.md`

- [non-blocker] **Safe replay: manual vs sandboxed re-request** (OQ-8). Source:
  *Open questions*.

## `_DOCS/02-architecture/threat-model.md`

- [blocker] **Which ranges can ever be authorized** (OQ-3) — e.g. RFC1918 for a
  customer's internal app, without weakening the SSRF guard. Source:
  *Open questions*.
- [non-blocker] **Evidence retention vs. cost/privacy** (OQ-9). Source:
  *Open questions*.

## `_DOCS/02-architecture/spikes.md`

- [non-blocker] **SP-01** — can a curated check set cover OWASP basics without
  mutating target data? Source: *Register*.
- [non-blocker] **SP-02** — does delta-based verification cut false positives
  enough to ship? Source: *Register*.
- [blocker] **SP-03** — what egress proxy gives reliable scope enforcement + DNS
  pinning? Source: *Register*.
- [blocker] **SP-04** — which auth methods are safely supportable? Source:
  *Register*.
- [non-blocker] **SP-05** — can we crawl a SPA without a full headless browser in
  v1? Source: *Register*.

## `_DOCS/02-architecture/infrastructure/database.md`

- [non-blocker] **Row-level security vs. repository-only enforcement** (OQ-10).
  Source: *Open questions*.

## `_DOCS/02-architecture/infrastructure/secrets.md`

- [blocker] **Target credential storage model** (OQ-2) — central vault vs. owner-
  provided vault per scan. Source: *Open questions*.

## `_DOCS/02-architecture/services/api.md`

- [non-blocker] **API contract source** (OQ-11) — OpenAPI-first vs code-first.
  Source: *Open questions*.

## `_DOCS/02-architecture/services/orchestrator.md`

- [blocker] **Exactly-once vs at-least-once job semantics** (OQ-7). Source:
  *Open questions*.

## `_DOCS/02-architecture/services/worker.md`

- [blocker] **Check sandbox technology** (OQ-12) — process vs container per check.
  Source: *Open questions*.

## `_DOCS/03-runtime/local-dev.md`

- [non-blocker] **Local target network isolation** (OQ-3) — same compose network
  vs isolated to exercise egress. Source: *Open questions*.

## `_DOCS/04-development/design/plan.md`

- [non-blocker] **Paused ("authorization expired") copy** (OQ-15) — communicate
  without implying the target is being attacked. Source: *Open design questions*.

## `_DOCS/06-compliance/README.md`

- [blocker] **Controller vs. processor for evidence** (OQ-13). Source:
  *Open questions*.
- [non-blocker] **Evidence retention given possible target PII** (OQ-9). Source:
  *Open questions*.

## `_DOCS/06-compliance/authorization-records.md`

- [blocker] **Accepted attestation format(s) and maximum validity** (OQ-1).
  Source: *Open questions*.

## `_DOCS/06-compliance/retention-schedule.md`

- [non-blocker] **Evidence retention period vs. storage/privacy cost** (OQ-9).
  Source: *Open questions*.

## `_DOCS/06-compliance/gdpr.md`

- [blocker] **Controller vs. processor for evidence** (OQ-13). Source:
  *Open questions*.

<!--
  Group by source file. When a question is resolved, remove it from its source
  doc AND from this index in the same change, and update the counts.
  A question that is not listed here is not tracked.
-->
