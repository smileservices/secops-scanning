---
id: screen-scan-detail
type: screen
title: Scan detail
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
route: /scans/{id}
area: dashboard
related:
  flows: [flow-run-scan, flow-ci-scan]
  states: [state-scan]
  sequences: [seq-scan-orchestration]
  code: []
---

# Scan detail — screen

## Purpose

Show a scan's progress and outcome: state, endpoints crawled, checks run,
findings/observations produced, and any paused/failed reason — with a cancel
action while it is running.

## Layout

- **Header**: target, profile + version, state badge, timestamps.
- **Progress**: endpoints crawled, requests made, checks complete/failed.
- **Reason banner**: present only for `Paused`/`Failed` (e.g. auth expired).
- **Findings list**: severity, check, endpoint → link to finding.
- **Observations list**: candidates not verified (collapsed by default).
- **Actions**: Cancel (if running/paused), Re-run, Export.

## Copy

| Element | Copy (placeholder form) | Pinned |
| --- | --- | --- |
| Paused banner | Scan paused: {reason}. No requests are being sent. | yes (safety) |
| Failed banner | Scan failed: {reason}. Partial results are retained. | no |
| Cancel confirm | Cancel this scan and drain in-flight requests? | yes |
| Empty findings | No verified findings. {n} observation(s) recorded. | no |
| Scope badge | In-scope requests only | yes (safety) |

## Actions

| Action | Trigger | Result |
| --- | --- | --- |
| Cancel | Button | `Running|Paused → Cancelled` |
| Re-run | Button | New scan with same profile |
| Export | Button | JSON/HTML report (redacted) |
| Open finding | Row click | `screen-finding-detail` |

## Validation

Cancellation requires engagement membership. Export requires the scan to be in a
terminal state.

## Navigation outcomes

| Outcome | Trigger | Next screen / exit |
| --- | --- | --- |
| Finding | Click finding | `screen-finding-detail` |
| Back | Breadcrumb | `screen-dashboard` |
| Re-run started | Confirm | new `screen-scan-detail` |

## Edge cases

- **Auth expired mid-scan** — `Paused` banner with a link to renew authorization;
  no requests are sent until resumed.
- **Partial results after failure** — findings already persisted remain; the
  screen says the scan is incomplete.
- **Zero endpoints** — explicit "crawl produced no in-scope endpoints" note.

## Open questions

- [ ] Whether observations are visible to developers or only security engineers.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
