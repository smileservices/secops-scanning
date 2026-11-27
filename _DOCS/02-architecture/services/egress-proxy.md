# Egress proxy

## Responsibility

The **only** component allowed to open a connection to a target. For every
request it evaluates the scan's authorization and scope, blocks private/metadata
ranges, pins DNS, and either forwards the request or returns a deny reason. It is
the security enforcement point of the product (ADR-0002).

## Owns

- The scope decision for every request.
- DNS resolve-and-pin, redirect handling, private-range blocking.
- Credential injection (fetch target credentials, apply them at the wire, never
  return them to the worker).

## Does NOT own

- Deciding *what* to request (→ worker).
- Scan state (→ orchestrator).
- Authorization creation (→ API); it only *reads* the active authorization.

## Interfaces

| Interface | Direction | Contract |
|---|---|---|
| Request from worker | inbound | `{scan_id, method, url, auth_ref}` |
| Scope Engine | internal | Pure `allow/deny(reason)` over policy + request |
| Target | outbound | Only on `allow` |
| Secret manager | outbound | Fetch target credential by `auth_ref` |

## Data

| Store | Data | Notes |
|---|---|---|
| Policy cache | authorization state + scope digest | TTL short; **fail closed** on miss |
| Secret manager | target credentials | never persisted or logged |

## Failure and scaling notes

- **Fail closed**: policy unavailable ⇒ deny, never allow.
- Deny reasons are first-class: `OUT_OF_SCOPE`, `METHOD_DENIED`,
  `AUTH_EXPIRED`, `PRIVATE_RANGE_BLOCKED`, `INVALID_URL`, `DNS_REBIND_BLOCKED`.
- Horizontally scalable; denials are cheap and must not be retried.

## Open questions

- [ ] Sidecar vs. standalone deployment; DNS pinning implementation — OQ-3.
