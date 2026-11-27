# 0003 — Evidence-backed findings only

- Status: accepted
- Date: 2026-11-27

## Context

Scanners that report unverified guesses train teams to ignore them. A finding
that cannot be reproduced cannot be fixed, and an unsubstantiated claim exposes
the operator to dispute. At the same time, capturing evidence means capturing
target data that may itself be sensitive.

## Decision

A **Finding** exists only when:

1. a candidate is **verified** by a confirmation step, and
2. a redacted, replayable **request/response pair** is stored and linked.

Candidates that fail verification are stored as **Observations**, never shown as
findings. Evidence is redacted before storage; if redaction cannot complete, the
finding is withheld rather than stored unredacted.

## Consequences

- Easier: every finding is defensible and actionable; reports carry proof.
- Harder: verification logic per check; evidence storage costs and retention
  policy; redaction must be reliable.
- Enforcement: no finding row without an evidence id; evidence is append-only and
  content-hashed; the triage UI refuses to render unredacted evidence.
