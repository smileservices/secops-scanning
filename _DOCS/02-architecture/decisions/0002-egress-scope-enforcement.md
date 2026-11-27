# 0002 — Enforce scope at the egress proxy

- Status: accepted
- Date: 2026-11-27

## Context

Scope checks scattered across crawler, checks, and HTTP wrappers are easy to
bypass: a new check forgets the guard, or a redirect/DNS rebind slips past a
URL-string comparison. A scanner is also a natural SSRF pivot if it can be told
to fetch arbitrary URLs.

## Decision

Introduce a single **Egress Proxy**. It is the only component permitted to open
connections to a target. For every request it:

1. normalizes the URL (IDNA, lowercase host, strips userinfo),
2. evaluates method/host/port/path against the scan's scope via the **Scope
   Engine** (deny-by-default),
3. rejects loopback, link-local, metadata, and private ranges unless the target
   was explicitly authorized for that address,
4. resolves DNS and **pins the resolved IP for the connection** (mitigating
   rebinding),
5. never auto-follows a redirect that leaves scope, and
6. **fails closed** if the policy cannot be loaded.

Workers, checks, and the crawler must call the proxy; they may not use a raw
HTTP client against a target.

## Consequences

- Easier: one place to audit and test scope; SSRF defense is centralized.
- Harder: egress is on the critical path — it must be fast and highly available;
  its failure mode is "no scan", never "scan unsafely".
- Enforcement: code review rejects any direct target HTTP client outside egress;
  the proxy emits a scope decision (allow/deny + reason) for every request.
