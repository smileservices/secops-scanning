---
id: screen-dashboard
type: screen
title: Scanner dashboard
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
route: /
area: dashboard
related:
  flows: [flow-run-scan, flow-triage-finding]
  states: [state-scan]
  sequences: []
  code: []
---

# Scanner dashboard — screen

## Purpose

Give the engagement owner a single view of targets, recent scans, and open
findings by severity, and the entry point to start a scan or open a finding.

## Layout

- **Header**: engagement selector, current user, "New target" action.
- **Summary strip**: counts — targets, running scans, open findings by severity
  (Critical/High/Medium/Low).
- **Targets table**: name, host(s), authorization status, last scan, action.
- **Recent scans list**: target, profile, state, started, duration.
- **Findings panel**: newest confirmed findings with severity + target.

## Copy

| Element | Copy (placeholder form) | Pinned |
| --- | --- | --- |
| Empty state | No targets yet. Onboard and authorize a target to begin. | no |
| Auth warning | {n} target(s) have an expired authorization and cannot be scanned. | yes (safety) |
| Scan action | Start scan | no |
| Severity labels | Critical / High / Medium / Low | yes (gate uses them) |
| No findings | No open findings for this engagement. | no |

## Actions

| Action | Trigger | Result |
| --- | --- | --- |
| New target | Header button | Navigate to `screen-target-new` |
| Start scan | Row action | Open profile chooser, then `flow-run-scan` |
| Open finding | Click finding | Navigate to `screen-finding-detail` |
| Filter by severity | Severity chip | Filter findings panel |
| Switch engagement | Selector | Reload scoped to engagement |

## Validation

Client-side only: prevents starting a scan when authorization shows Expired
(disabled action with reason). The authoritative check remains server-side
preflight.

## Navigation outcomes

| Outcome | Trigger | Next screen / exit |
| --- | --- | --- |
| New target | Click "New target" | `screen-target-new` |
| Scan started | Confirm start | `screen-scan-detail` |
| Finding opened | Click finding | `screen-finding-detail` |

## Edge cases

- **No authorization on file** — targets show Blocked; Start is disabled with a
  link to the authorization section.
- **Long-running scans** — states refresh; `Paused` shows its reason.
- **Zero engagements** — empty state points to onboarding.

## Open questions

- [ ] Should the dashboard show observations, or only findings?

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
