# Diagram registry

Every diagram in this directory is listed here. Agents read this file first.
Add a row in the same change that adds a diagram.

## Flows

| ID | Title | Scope | Status | File |
| --- | --- | --- | --- | --- |
| `flow-onboard-target` | Onboard and authorize a target | scanner / target management | `review` | [diagrams/flows/onboard-target.flow.md](diagrams/flows/onboard-target.flow.md) |
| `flow-run-scan` | Start and run a scan | scanner / scan execution | `review` | [diagrams/flows/run-scan.flow.md](diagrams/flows/run-scan.flow.md) |
| `flow-triage-finding` | Triage a finding | scanner / findings | `review` | [diagrams/flows/triage-finding.flow.md](diagrams/flows/triage-finding.flow.md) |
| `flow-ci-scan` | Gate CI on a scan | scanner / CI integration | `review` | [diagrams/flows/ci-scan.flow.md](diagrams/flows/ci-scan.flow.md) |

## States

| ID | Subject | Initial state | Status | File |
| --- | --- | --- | --- | --- |
| `state-scan` | Scan | `Queued` | `review` | [diagrams/states/scan.state.md](diagrams/states/scan.state.md) |
| `state-finding` | Finding | `New` | `review` | [diagrams/states/finding.state.md](diagrams/states/finding.state.md) |
| `state-authorization` | Authorization | `Draft` | `review` | [diagrams/states/authorization.state.md](diagrams/states/authorization.state.md) |

## Sequences

| ID | Title | Trigger | Status | File |
| --- | --- | --- | --- | --- |
| `seq-scan-orchestration` | Orchestrate one scan | `POST /targets/{id}/scans` | `review` | [diagrams/sequences/scan-orchestration.sequence.md](diagrams/sequences/scan-orchestration.sequence.md) |
| `seq-scope-enforcement` | Enforce scope at egress | Any check about to send a request | `review` | [diagrams/sequences/scope-enforcement.sequence.md](diagrams/sequences/scope-enforcement.sequence.md) |

## Screens

| ID | Title | Route | Area | Status | File |
| --- | --- | --- | --- | --- | --- |
| `screen-dashboard` | Scanner dashboard | `/` | dashboard | `review` | [diagrams/screens/dashboard.screen.md](diagrams/screens/dashboard.screen.md) |
| `screen-target-new` | New target + authorization | `/targets/new` | dashboard | `review` | [diagrams/screens/target-new.screen.md](diagrams/screens/target-new.screen.md) |
| `screen-scan-detail` | Scan detail | `/scans/{id}` | dashboard | `review` | [diagrams/screens/scan-detail.screen.md](diagrams/screens/scan-detail.screen.md) |
| `screen-finding-detail` | Finding detail | `/findings/{id}` | dashboard | `review` | [diagrams/screens/finding-detail.screen.md](diagrams/screens/finding-detail.screen.md) |
