# Scanner domain model

The load-bearing nouns of `SECOPS`. Use these terms everywhere — code, docs,
tests, and UI copy. One concept, one name.

## Terms

| Term | Definition |
|---|---|
| **Engagement** | The tenant/isolation boundary. A client project owning targets, scans, findings, credentials, and evidence. |
| **Target** | A web application to be scanned: seed URLs + scope + authorization + optional auth method. |
| **Scope** | The allow-list of schemes, hosts, ports, paths, and methods a scan may touch. Everything else is denied. |
| **Authorization** | An owner-attested, time-bounded record permitting scans of a target within its scope. A signed artifact plus metadata. |
| **Scan profile** | A named, versioned bundle: check set + crawl policy + rate limits + auth method. |
| **Scan** | One execution of a scan profile against a target. A state machine (`state-scan`). |
| **Crawl** | Bounded discovery of URLs within scope, producing the endpoint inventory for a scan. |
| **Check** | A versioned, parameterized test with metadata (CWE, OWASP category, severity, remediation). Emits *candidates*. |
| **Candidate** | A potential issue produced by a check, not yet verified. |
| **Finding** | A verified vulnerability instance: severity, location, remediation, evidence, lifecycle. |
| **Observation** | A candidate that could not be verified. Stored for audit, never surfaced as a finding. |
| **Evidence** | The redacted request/response pair (or diff) that proves a finding and can be replayed. |
| **Rate budget** | Per-scan, per-host request limits that bound load on the target. |

## Relationships

```text
Engagement 1─* Target 1─* Scan 1─* Finding 1─1 Evidence
                    │          └─* Observation
                    └─1 Authorization (at most one active)
Scan profile ──used by──> Scan
Check ──produces──> Candidate ──verified as──> Finding | Observation
```

## Key rules

- A **Target** always has a **Scope**; an empty scope denies everything.
- A **Scan** requires an **active Authorization** whose scope covers the target
  at the moment preflight runs.
- A **Finding** requires **Evidence**; a **Candidate** without evidence remains
  an **Observation**.
- **Evidence** and **Audit** records are append-only.
