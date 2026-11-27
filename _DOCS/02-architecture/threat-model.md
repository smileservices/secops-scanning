# Threat model

Assets, adversaries, threats, and mitigations for `SECOPS`. Keep this short
enough to be read; it is a working document, not a compliance artifact. The
scanner is a **privileged tool** — it lives inside networks, holds credentials,
and sends arbitrary HTTP — so the model treats *the scanner itself* as an attack
surface, not only the targets it scans.

## Assets

| Asset | Why it matters | Where it lives |
|---|---|---|
| Authorization records | The legal and safety basis for every request | Database (append-only) |
| Target credentials / session tokens | Grant full access to the scanned app | Secret manager + per-scan injection |
| Evidence (request/response) | Proves findings; may contain target PII/secrets | Object store, encrypted |
| Findings + audit trail | Trust and accountability | Database (append-only) |
| Scanner network position | Reachable from internal segments; valuable pivot | Deployment network / egress |
| Check catalogue | Malicious/buggy checks can harm targets | Versioned, signed catalogue |
| Tenant data | Cross-tenant leak is a breach | Database/object store, tenant-scoped |

## Adversaries

| Adversary | Capability | Motivation |
|---|---|---|
| External attacker | Can reach the scanner's public UI/API; may control a target URL | Use the scanner as an SSRF/pivot proxy; steal evidence |
| Malicious/compromised tenant | Valid account, can define targets | Scan unauthorized hosts; read another engagement's data |
| Insider operator | Privileged access to infra | Exfiltrate credentials/evidence; cover tracks |
| Target owner in dispute | Owns or disputes the target | Claim scanning was unauthorized; needs audit proof |
| Supply-chain actor | Can influence a dependency or a check | Execute code in the worker; tamper findings |

## Threats

| ID | Threat | Asset | Mitigation | Residual risk |
|---|---|---|---|---|
| T1 | **SSRF pivot** — crawled URL points to cloud metadata / internal service | Network, credentials | Egress denies private/link-local/loopback/metadata unless explicitly authorized; resolve-then-connect pinning | Slow DNS rebinding edge cases |
| T2 | **Scope escape via redirect or DNS rebinding** | Targets, trust | Deny-by-default; re-evaluate every hop; never auto-follow out-of-scope redirects | Misconfigured scope rules |
| T3 | **Credential/PII theft via logs or evidence** | Credentials, evidence | Encrypt at rest; redact evidence; never log bodies/cookies/tokens | Redaction misses a novel secret format |
| T4 | **Cross-tenant data leak** | Tenant data | `tenant_id` on every row; query-level enforcement; scoped evidence URLs | Bugs in a new query path |
| T5 | **Unauthorized scan via forged/expired auth** | Authorization | Signed records; scope-digest binding; preflight **and** per-request egress check | Clock skew at expiry boundary |
| T6 | **Malicious/destructive check** | Target data | Non-destructive default; capability allow-list; sandboxed worker; review gate for mutating checks | Authorized-but-harmful check with owner consent |
| T7 | **DoS of target via scan** | Target availability | Per-host rate budget; concurrency caps; safe methods only by default | Aggressive user-supplied profile |
| T8 | **Evidence/finding tampering** | Trust, audit | Append-only tables; evidence content hashing; audit log | DB admin with root access |
| T9 | **False positives/negatives** | Trust in product | Verification step; confidence; observations separated from findings | Novel app behaviour confuses a check |
| T10 | **Scanner host compromise** | Everything | Least-privilege service accounts; no long-lived cloud creds; restricted egress | Host-level 0-day |
| T11 | **Log injection / denial of audit** | Audit | Structured logging; length caps; append-only audit | Storage exhaustion |

## Trust boundaries

- **Browser → API** — authenticated session; RBAC per engagement; CSRF-safe
  same-origin. Nothing privileged is reachable from the browser.
- **CI token → API** — scoped token: start scan + read results only; cannot
  change scope or authorization.
- **Worker → Egress Proxy** — worker asks; egress decides. The worker is *not*
  trusted to enforce scope.
- **Egress → Target (the wire)** — the authoritative scope boundary; every
  request evaluated against the scan's authorization and scope.
- **Egress → internal/DNS/metadata** — blocked by default; only the authorized
  target ranges are reachable.
- **Service → Secret manager** — least-privilege read paths; secrets injected at
  runtime, never persisted in the app DB.
- **Findings → Evidence store** — access mediated by the findings service;
  evidence URLs are tenant-scoped and short-lived.

## Open questions

- [ ] Which ranges can ever be authorized (e.g. RFC1918 for a customer's
  internal app) without weakening the SSRF guard? — OQ-3, blocker.
- [ ] Evidence retention period vs. storage cost/privacy — OQ-9.
