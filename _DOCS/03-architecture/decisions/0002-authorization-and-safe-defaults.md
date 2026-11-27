# 0002 — Authorization and safe defaults before any scan

- Status: accepted
- Date: 2026-11-27

## Context

Scanning can be intrusive and, against a system without permission, unlawful.
The toolbox bundles exploit and brute-force tools next to read-only scanners; a
single mistaken invocation can damage a target or expose credentials.

## Decision

1. **No run without a current authorization record.** The record names the
   target, scope, window, owner, and allowed profiles
   (`06-compliance/authorization-records.md`).
2. **Read-only by default.** Default profiles use discovery and safe checks;
   destructive or mutating actions are out of scope.
3. **Intrusive tools are isolated.** Everything under `01-catalogue/tools/validation/`
   runs only in the `validation` profile, with separate written authorization and
   an isolated lab target.
4. **Stop conditions are binding.** Leaving scope, target degradation, a leaked
   credential, or an expired window stops the run.

## Consequences

- Easier: a defensible audit trail; a mistaken profile cannot silently become an
  attack.
- Harder: scheduled scans need a live record check inside the job; some
  automation is blocked until the record exists.
- Every runbook must name the authorization record it relies on, and every
  profile is tagged with its authorization requirement.
