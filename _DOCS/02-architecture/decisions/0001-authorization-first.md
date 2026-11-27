# 0001 — Authorization-first scanning

- Status: accepted
- Date: 2026-11-27

## Context

A web scanner sends attacker-shaped traffic. Sending it without permission is,
at best, a contract breach and, often, a crime. The product's trust — and its
legal footing — depends on every request being covered by explicit permission.
Bolting authorization on after the scan engine exists invites code paths that
skip it.

## Decision

No request may be sent to a target unless:

1. an **Authorization** record for the target's engagement exists,
2. its state is `Active` and `now ∈ [valid_from, valid_until]`, and
3. its bound **scope digest** matches the target's current scope.

Authorization is checked at **preflight** (before a scan starts) **and** at
**egress** (for every request). A scan queues only after preflight; a scan
started before an authorization expires stops at egress when it does.

## Consequences

- Easier: a single, testable rule ("no auth, no request") that auditors can
  verify; scanning is defensible.
- Harder: the authorization record must be created/attested before any scan,
  including in dev and CI.
- Enforcement: authorization state and digest are first-class in the data model;
  egress reads them per request. Any path that opens a socket to a target
  without this check is a P0 defect.
