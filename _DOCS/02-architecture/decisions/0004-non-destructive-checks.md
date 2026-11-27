# 0004 — Non-destructive checks by default

- Status: accepted
- Date: 2026-11-27

## Context

Active scanners can break things: deleting records, changing passwords, filling
queues, or hammering endpoints. A scanner that can damage a production app is
a liability, and the damage is hard to attribute and harder to undo.

## Decision

Every check in the catalogue is **non-destructive by default**:

- no DELETE/PUT/PATCH that mutates business state, no password/email changes;
- no unbounded request loops; every check runs inside a **rate budget** and
  concurrency cap;
- any check that must write creates only a documented, reversible **test
  artifact** (e.g. a clearly-marked throwaway record) and requires an ADR plus
  explicit opt-in.

Mutating behaviour is never enabled by a profile default.

## Consequences

- Easier: safe to run against production within agreed windows; simpler
  authorization story.
- Harder: some vulnerability classes (e.g. destructive business-logic bugs) are
  not coverable without a dedicated, opt-in mode.
- Enforcement: each check's metadata declares `destructive: false` and its
  request budget; the worker refuses checks that exceed the budget or declare
  destructive behaviour without the opt-in.
