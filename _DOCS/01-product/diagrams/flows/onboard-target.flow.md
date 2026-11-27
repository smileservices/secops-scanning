---
id: flow-onboard-target
type: flow
title: Onboard and authorize a target
status: review            # draft | review | approved | deprecated
version: 0.1.0
updated: 2026-11-27
owners: [owner]
scope: scanner / target management
actors: [engagement-owner, console, api, egress-proxy]
entry: Engagement owner opens "New target"
success: Target is active with an active authorization covering its scope
related:
  states: [state-authorization]
  sequences: [seq-scope-enforcement]
  code: []
---

# Onboard and authorize a target

## Purpose

Turn a web application the owner is permitted to test into a scannable
**Target**: declare its **Scope**, attach an **Authorization**, and confirm the
edge can reach it without leaving scope. No target becomes scannable without
this flow.

## Actors and systems

| Actor / system | Role in this flow |
| --- | --- |
| Engagement owner | Declares the target, scope, and authorization |
| Console | Captures input; convenience validation only |
| API | Authoritative validation; persists target + authorization |
| Egress proxy | Executes the reachability probe inside scope |

## Diagram

```mermaid
flowchart TD
    IN(["Entry - owner opens New target"]) --> F1["Enter seed URL"]
    F1 --> F2["Declare scope"]
    F2 --> D1{"Scope valid and non-empty?"}
    D1 -- no --> F3["Show scope errors"]
    F3 --> F2
    D1 -- yes --> F4["Attach authorization"]
    F4 --> D2{"Authorization active and covers scope?"}
    D2 -- no --> F5["Block: reason shown"]
    F5 --> OUTERR(["Exit - target not scannable"])
    D2 -- yes --> F6["Reachability probe via egress"]
    F6 --> D3{"In scope and reachable?"}
    D3 -- no --> F7["Save as Unverified"]
    F7 --> OUTPEND(["Exit - saved, pending reachability"])
    D3 -- yes --> F8["Activate target"]
    F8 --> OUT(["Exit - target scannable"])
```

## Node dictionary

| ID | Kind | Label | What happens | Owner surface |
| --- | --- | --- | --- | --- |
| IN | entry | Entry - owner opens New target | Owner selects "New target" | `screen-target-new` |
| F1 | step | Enter seed URL | Capture one or more seed URLs (scheme+host+port) | `screen-target-new` |
| F2 | step | Declare scope | Capture allowed hosts/ports/paths/methods | `screen-target-new` |
| D1 | decision | Scope valid and non-empty? | Scope parses and allows ≥1 URL; deny-by-default otherwise | API |
| F3 | step | Show scope errors | Precise, per-field errors | `screen-target-new` |
| F4 | step | Attach authorization | Record owner attestation + validity window + scope digest | `screen-target-new` |
| D2 | decision | Authorization active and covers scope? | Active record, not expired, digest matches scope | API |
| F5 | step | Block: reason shown | Refuse activation; state = Blocked | console |
| F6 | step | Reachability probe via egress | One HEAD/GET to a seed URL through the scoped edge | egress proxy |
| D3 | decision | In scope and reachable? | Egress allows the request and target answers | egress proxy |
| F7 | step | Save as Unverified | Persist target; no scans allowed while unverified | API |
| F8 | step | Activate target | Target state = Active; authorization = Active | API |
| OUT | exit | Exit - target scannable | Target + active authorization exist | — |
| OUTPEND | exit | Exit - saved, pending reachability | Target exists, not scannable | — |
| OUTERR | exit | Exit - target not scannable | Nothing persisted as active | — |

Kinds: `entry`, `step`, `decision`, `exit`, `subflow`.

## Decision rules

| Decision | Branch | Condition (explicit) |
| --- | --- | --- |
| D1 | yes | Scope has ≥1 allow rule and every rule parses; at least one rule matches a seed URL |
| D1 | no | Scope empty, unresolvable, or matches no seed URL |
| D2 | yes | Authorization exists, `state=Active`, `now ∈ [valid_from, valid_until]`, scope digest equals target scope digest |
| D2 | no | Missing, Draft, Expired, Revoked, or digest mismatch |
| D3 | yes | Egress decision = allow **and** response status ∈ 2xx/3xx/401/403 (reachable) |
| D3 | no | Egress denies (out of scope / private range) **or** connection fails |

## Failure paths and edge cases

- **Scope matches no seed** — reject before authorization; the fix is a scope or
  seed change by the owner, not a scan.
- **Authorization valid but for a different scope** — block; the digest binds
  the authorization to the exact scope.
- **Private/loopback seed in dev** — allowed only with an explicit dev flag and
  a matching authorization; otherwise `PRIVATE_RANGE_BLOCKED`.
- **Seed redirects out of scope** — the probe stops at the redirect; the target
  stays scannable but the redirect target is never followed.
- **Expired authorization discovered mid-onboarding** — target is Blocked; scans
  cannot start.

## Open questions

- [ ] Authorization attestation format (signed token vs DNS proof) — OQ-1.
- [ ] Whether unverified targets may run a "connectivity only" probe repeatedly.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
