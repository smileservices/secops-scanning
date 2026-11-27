# 05-operations

How the SECOPS scan host is deployed and operated: runtime environments,
deployment, schedules, feed updates, and maintenance.

## Contents

| Path | Purpose |
|---|---|
| `runtime/` | Local dev, environments, secrets |
| `deployment/` | Provisioning the scan host |
| `schedules.md` | Cadence per profile (cron / CI) |
| `feed-updates.md` | Greenbone/Nuclei/Trivy feed and template refresh |
| `plans/` | Operations work queue (`queue.md`, `wip.md`, `done.md`) |
| `devops_goal.md` | The measurable target for the ops layer |

Install and run procedures live in [`../02-runbooks/`](../02-runbooks/), not in
this folder.

## Rules

- Every environment has a documented config/credential parity contract with
  local dev; drift is a bug.
- Maintenance procedures are written for a tired human at 03:00: exact
  commands, expected output, and a stop condition.
- Secrets never appear in this folder; reference the secret path only.
- A production incident produces a log entry and, when behaviour must change, a
  bug entry.
