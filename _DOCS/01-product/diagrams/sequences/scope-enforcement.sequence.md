---
id: seq-scope-enforcement
type: sequence
title: Enforce scope at egress
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
trigger: Any component about to send a request to a target
participants: [worker, egress, scope-engine, target]
sync: sync
idempotent: yes
related:
  flows: [flow-run-scan, flow-onboard-target]
  states: [state-authorization]
  code: []
---

# Enforce scope at egress — sequence

## Purpose

Pin the **single chokepoint** where every outbound target request is allowed or
denied. Authorization and scope are checked against the loaded policy at request
time; a component cannot widen scope by asking differently.

## Diagram

```mermaid
sequenceDiagram
    autonumber
    participant W as Worker
    participant E as Egress Proxy
    participant S as Scope Engine
    participant T as Target

    W->>E: request(method, url, auth_ref)
    E->>E: normalize url, resolve host
    E->>S: evaluate(scan_id, method, host, port, path)
    S->>S: load authorization + scope
    alt authorization inactive/expired
        S-->>E: deny(AUTH_EXPIRED)
        E-->>W: blocked(reason)
    else host/port/path/method not allowed
        S-->>E: deny(OUT_OF_SCOPE | METHOD_DENIED)
        E-->>W: blocked(reason)
    else resolves to blocked range
        S-->>E: deny(PRIVATE_RANGE_BLOCKED)
        E-->>W: blocked(reason)
    else allowed
        S-->>E: allow
        E->>T: request
        T-->>E: response
        E-->>W: response(redacted)
    end
```

## Participants

| Alias | Name | Kind | Responsibility |
| --- | --- | --- | --- |
| W | Worker | service | Crawl/check code; never opens a socket |
| E | Egress Proxy | service | Owns connections to targets; applies decision |
| S | Scope Engine | service | Pure decision function over policy + request |
| T | Target | external | Scanned application |

## Step contract

| # | From → To | Message | Payload / shape | Notes |
| --- | --- | --- | --- | --- |
| 1 | W → E | request(method,url,auth_ref) | `{scan_id, method, url, auth_ref}` | No raw credentials |
| 2 | E → E | normalize + resolve | — | IDNA, lowercase host, no userinfo |
| 3 | E → S | evaluate(...) | policy key = scan_id | Fresh policy read |
| 4 | S → E | allow / deny(reason) | reason code | Deny wins |
| 5 | E → T | request | — | Only on allow |
| 6 | T → E | response | — | Captured, then redacted |
| 7 | E → W | response(redacted) | — | Secrets stripped |

## Failure modes

| Step | Failure | Response | Retry / recovery |
| --- | --- | --- | --- |
| 2 | URL unparseable | deny(INVALID_URL) | No retry |
| 2 | Host resolves to private/metadata range | deny(PRIVATE_RANGE_BLOCKED) unless explicitly authorized | No retry |
| 3 | Policy load fails | **fail closed**: deny | Retry policy read, never allow blind |
| 5 | Connection error | error recorded | Bounded retry, budget-aware |

## Non-functional notes

- **Timeouts** — DNS + connect + read budgets; total must fit the check budget.
- **Retries** — never retry a deny; a deny indicates a bug or an attack.
- **Auth** — decision uses the authorization bound to `scan_id`, not a client-
  supplied scope. The egress proxy is the authority, not the caller.

## Open questions

- [ ] DNS-rebinding protection details (resolve-then-connect pinning) — OQ-3.
- [ ] Whether the proxy is a sidecar or a separate deployment unit.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
