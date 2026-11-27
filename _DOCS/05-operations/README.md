# 05-operations

How `SECOPS` itself is deployed and operated: environments, release process,
monitoring, and runbooks. This is about operating the **scanner**, not running a
scan.

## Contents

| Path | Purpose |
|---|---|
| `deployment/` | Deployment topology, environments, release procedure |
| `plans/` | Operations work queue (`queue.md`, `wip.md`, `done.md`) |
| `devops_goal.md` | The measurable target for the ops layer |
| `runbooks/` | Incident, backup/restore, rollback, and on-call procedures |

## Rules

- Every deployment environment has a documented config/credential parity
  contract with local dev; drift is a bug.
- Runbooks are written for a tired human at 03:00: exact commands, expected
  output, and a stop condition.
- Secrets never appear in this folder; reference the secret path only.
- **Egress controls are production-changing.** Any change to scope enforcement,
  private-range policy, or rate budget is an incident-class change and needs an
  ADR + review.
- A production incident produces a log entry and, when behaviour must change, a
  bug entry.
