# Open Questions — Resolution Plan

How the project addresses the open questions tracked in [`index.md`](index.md).

Process: pick a workstream → resolve the questions in the **source docs**
(decision, `[x]` flip, changelog, version bump per `../AGENTS.md`) → sync
`index.md` in the same change → commit. A question is resolved when its source
doc no longer lists it **and** the index no longer lists it.

Priorities: **blockers first**, then non-blockers grouped by milestone.

## Workstream 1 — Safety foundation (blocks M2, must land first)

- **OQ-1 / SP-04 — authorization attestation + validity.** Decide signed record
  vs. DNS proof (or both) and a maximum validity window. Output: ADR + updated
  `authorization-records.md`.
- **OQ-3 / SP-03 — egress + SSRF.** Decide which ranges can ever be authorized,
  egress deployment shape (sidecar vs standalone), and DNS pinning. Output: ADR
  amending ADR-0002 + tests.
- **OQ-2 — authenticated scanning + target credentials.** Decide whether v1
  includes authenticated scanning and how credentials are stored (central vault
  vs. owner vault). Output: ADR + `infrastructure/secrets.md`.
- **OQ-4 — rate budget + concurrency.** Choose safe defaults; they become the
  worker's starting configuration.

## Workstream 2 — Scan pipeline (blocks M3–M5)

- **OQ-7 — queue + delivery semantics.** Choose the queue and at-least-once with
  idempotent `scan_id`.
- **OQ-12 — check sandbox.** Choose process vs. per-check container with a
  capability allow-list.
- **OQ-5 — fingerprint/dedupe.** Define the finding fingerprint and merge rule.
- **OQ-6 — CI completion.** Choose polling or webhooks.
- **OQ-8 — evidence replay.** Decide manual vs. sandboxed re-request.

## Workstream 3 — Data & tenancy (blocks M5, M8)

- **OQ-9 — evidence retention.** Pick a period balancing proof and privacy/cost.
- **OQ-10 — tenant enforcement.** RLS vs. repository-only, or both.
- **OQ-13 — controller/processor.** Legal decision for evidence processing.

## Workstream 4 — Non-blocking detail (during implementation)

- **OQ-11 — API contract source.**
- **OQ-14..OQ-19 — UI/observability detail** (observations visibility, paused
  presentation, partial findings, repeat probes, accepted-risk expiry,
  revocation reason).

## Definition of done

- Every `[ ]`/deferred/TBD item in the index is either resolved (source doc +
  index updated) or explicitly carried into `04-development/plan/queue.md` as a
  milestone item.
- The index's blocker count is zero before M1 code that depends on those
  decisions is merged; before launch, zero blockers overall.
- No source doc and index disagreement: any doc change touching an open question
  updates both in one commit.
