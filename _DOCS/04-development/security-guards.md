# Security guards — living contract

These are enforceable rules, not aspirations. Code review can and should point
here. A PR violating a guard does not merge; changing a guard requires an ADR.
A guard breach in **authorization, scope, or egress** is a P0 defect.

## Authorization and scope

- G1. **No authorization, no request.** Every request to a target is covered by
  an `Active` authorization whose validity window contains *now*.
- G2. **Scope is enforced at egress**, not by the scheduler, and never by the
  caller's claim. The egress proxy is the authority.
- G3. **Deny by default.** An empty/unknown scope allows nothing. A policy-load
  failure denies (fail closed).
- G4. **Authorization is bound to the scope digest.** A scope edit without a
  re-attested authorization blocks scanning.
- G5. **Every deny is logged with a reason code.** A silent block is a defect.
- G6. **Workers never open sockets to targets.** Only the egress proxy may.

## Egress and SSRF

- G7. Block loopback, link-local, cloud metadata, and private ranges unless the
  target is explicitly authorized for that address.
- G8. Resolve DNS and **pin the IP** for the connection; re-evaluate every
  redirect hop; never auto-follow a redirect out of scope.
- G9. Normalize the URL before evaluation (IDNA, lowercase host, strip
  userinfo); reject userinfo-encoded hosts.
- G10. No unbounded follow/retry loop; every request respects the rate budget.

## Checks and targets

- G11. **Non-destructive by default.** No DELETE/mutating PUT/PATCH, no password
  or email changes, no intentional DoS.
- G12. A mutating check requires an ADR, explicit opt-in, and a documented
  reversible test artifact.
- G13. Checks declare `destructive` and a request budget; the worker refuses a
  check that violates either.
- G14. Checks run sandboxed with a capability allow-list; a check cannot import a
  raw network client.
- G15. The check catalogue is versioned and integrity-checked; a check without
  metadata (CWE, severity, remediation) does not ship.

## Findings and evidence

- G16. **No finding without evidence.** A candidate that is not verified is an
  *observation*, never a finding.
- G17. Evidence is redacted **before** storage; if redaction fails, withhold the
  finding and log the failure.
- G18. Evidence and audit are **append-only**; corrections are new records.
- G19. A report may not claim an impact the stored evidence cannot show.

## Secrets and logging

- G20. **Never log** credentials, tokens, cookies, request/response bodies, or
  secrets — at any level, including debug. Log method/host/status/timing only.
- G21. Target credentials are read only by egress, injected at the wire, never
  persisted in the app DB, never returned to workers.
- G22. Secrets come from the secret manager at runtime; `.env` is local-only and
  gitignored. Staging/production use distinct throwaway/real secrets.
- G23. Exception handlers scrub payloads before logging; queue messages are
  opaque (`{scan_id}`), never credentials or bodies.

## Data and tenancy

- G24. **Tenant isolation:** every tenant row carries `engagement_id`; no query,
  cache key, or presigned URL crosses an engagement.
- G25. Evidence/report access is tenant-scoped and short-lived; the bucket is
  never public.
- G26. New columns holding target data, credentials metadata, or evidence need a
  data-inventory entry in `_DOCS/06-compliance/` in the same change.
- G27. Test fixtures and dev targets contain synthetic or known-vulnerable data
  only; never real target data.
- G28. Expose the minimum fields a surface needs; never return internal IDs where
  an opaque ID exists.

## Boundaries

- G29. Admin/internal APIs are backend-only, never reachable from a browser.
- G30. Authentication and authorization decisions are made server-side; UI checks
  are convenience only.
- G31. CI tokens are scoped (start-scan + read results) and cannot change scope
  or authorization.
