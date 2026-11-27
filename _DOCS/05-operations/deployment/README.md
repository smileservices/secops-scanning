# deployment

## Topology

| Component | Host | Purpose | Data |
|---|---|---|---|
| scan host | `<host>` | runs the profiles | findings + evidence |
| lab target | isolated network | authorized practice target | synthetic |
| evidence store | `~/secops/evidence/` or object storage | promoted proof | append-only |
| triage console | DefectDojo / Faraday | dedup + triage | findings |

## Provisioning

The host is provisioned from [`../../02-runbooks/host-setup.md`](../../02-runbooks/host-setup.md).
Tool stacks are pinned per runbook; do not install ad-hoc versions on a shared
host.

## Environments

For each environment, record:

- **Config source** — env file / secret manager path / CI variables.
- **Differences from local** — the deliberate pins that must match or are
  intentionally different.
- **Access** — who can deploy and how.
- **Backups** — what is backed up, how often, and how restore is tested.

## Release procedure

1. Pin the tool version and record it in `../../04-development/log.md`.
2. Update the feed/data and note the date.
3. Run the profile against the authorized lab target.
4. Store evidence and import findings.
5. Roll back by restoring the previous pinned version.

## Config / credential parity checklist

- [ ] Tool version matches the runbook pin.
- [ ] Feed update date is current.
- [ ] Authorization record is current for the target.
- [ ] Secret path exists and is readable only by the scanner.
- [ ] Evidence sink is writable and retention is recorded.
