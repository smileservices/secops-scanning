# Feature catalogue

The scope of `SECOPS`, one use case per row. Scope changes are recorded with a
date and an owner decision — never edited silently.

Status: `[ ]` planned · `[~]` in progress · `[x]` done · `[!]` blocked/dropped.

| ID | Use case | Flow | Status | Notes |
|---|---|---|---|---|
| UC1 | Create a target and declare its scope | `flow-onboard-target` | `[ ]` | Scope is an allow-list; deny by default. |
| UC2 | Attach and validate an authorization record | `flow-onboard-target` | `[ ]` | Active record required before any scan. |
| UC3 | Start a scan with a profile and watch progress | `flow-run-scan` | `[ ]` | Preflight checks authorization + scope. |
| UC4 | Crawl the in-scope surface and record endpoints | `flow-run-scan` | `[ ]` | Crawl is bounded by scope and rate limits. |
| UC5 | Execute safe checks and create candidates | `flow-run-scan` | `[ ]` | Non-destructive; rate-limited; cancellable. |
| UC6 | Verify candidates and store evidence | `flow-run-scan` | `[ ]` | Unverified ⇒ observation, not finding. |
| UC7 | Review findings with evidence and remediation | `flow-triage-finding` | `[ ]` | Evidence replayable; PII redacted. |
| UC8 | Triage: confirm / false-positive / accept-risk | `flow-triage-finding` | `[ ]` | Lifecycle tracked in `state-finding`. |
| UC9 | Trigger a scan from CI and gate on severity | `flow-ci-scan` | `[ ]` | Machine-readable result; exit code. |
| UC10 | Export a report | `flow-triage-finding` | `[ ]` | JSON + HTML; secrets redacted. |
| UC11 | Authenticated scanning (form/token) | `flow-run-scan` | `[!]` | Blocked by open question OQ-2. |

## Out of scope (for v1)

- Source-code / SAST analysis.
- Infrastructure / network port scanning.
- Exploitation frameworks or data-exfiltration payloads.
- Scanning targets without an authorization record — **never** in scope.
