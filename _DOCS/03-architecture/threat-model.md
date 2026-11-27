# Threat model

Assets, adversaries, threats, and mitigations for SECOPS. Keep this short enough
to be read; it is a working document, not a compliance artifact.

## Assets

| Asset | Why it matters | Where it lives |
|---|---|---|
| Scan host | Holds tools and credentials; a pivot into target networks | `~/secops/` |
| Target credentials | Authenticated scanning; misuse or leak compromises the target | secret manager |
| Evidence store | Proof of findings; may contain sensitive data | `~/secops/evidence/` |
| Authorization records | Proof the team was allowed to scan | `06-compliance/` |
| Feed and API tokens | Supply scanner data and the triage console | secret manager |

## Adversaries

| Adversary | Capability | Motivation |
|---|---|---|
| Malicious or compromised target | Controls HTTP/DNS responses the scanner consumes | Pivot the scanner, exfiltrate credentials |
| Careless or malicious operator | Can run any tool against any host | Out-of-scope scan, leaked evidence |
| External attacker on the host network | Network access to the scan host | Take over the scanner, steal findings |
| Supply chain (template/image) | Controls a scanner template or container image | Run code on the scan host |

## Threats

| ID | Threat | Asset | Mitigation | Residual risk |
|---|---|---|---|---|
| T1 | Out-of-scope request | Target / authorization | Record check + scope allow-list + stop conditions | Operator overrides the scope by hand |
| T2 | SSRF or network pivot through the scanner | Scan host / internal network | Deny private ranges and metadata endpoints; isolated lab | A tool with its own network client bypasses the check |
| T3 | Credential leak in output | Target credentials | Redaction at write; secret manager; review before sharing | A new tool logs headers by default |
| T4 | Malicious template, rule, or plugin | Scan host | Pin versions; review templates; no auto-pull on a shared host | Upstream compromise of a signed template |
| T5 | Evidence exposure | Evidence store | Restricted access, retention, encryption | Copy left in `out/` past retention |
| T6 | Scan host compromise | All assets | Unprivileged user, no inbound exposure, patching, least privilege | A kernel or container escape |
| T7 | Intrusive tool damage | Target | Separate authorization, isolated lab, cleanup plan | Incomplete rollback |
| T8 | Compromised container image | Scan host | Digest pinning; scan images before use | A pinned digest that is already malicious |

## Trust boundaries

- **Operator ↔ scan host** — SSH with MFA; no shared accounts.
- **Scan host ↔ target network** — egress is limited to authorized scope; private
  ranges and metadata endpoints are denied unless explicitly authorized.
- **Scan host ↔ evidence store** — write-only from scanners; read access is
  restricted.
- **CI ↔ cloud APIs** — read-only credentials scoped to the test account.

## Open questions

- None.
