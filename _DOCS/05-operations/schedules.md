# Schedules

When each profile runs, and what must be true before it does.

| Profile | Cadence | Trigger | Authorization |
|---|---|---|---|
| `network-baseline` | weekly | cron / calendar | current record for the range |
| `network-monitoring` | continuous | service start | current record for the segment |
| `recon` | monthly | calendar | current record for the domain |
| `vuln-management` | continuous | scanner import | inherits the importing profile |
| `web-app` | per release | CI / manual | current record for the app |
| `source-code` | per pull request | CI | none (source access only) |
| `container-supply-chain` | per image build + daily | CI | none (own images) |
| `cloud-posture` | daily + per IaC PR | cron / CI | read-only credentials |
| `host-audit` | monthly + continuous | cron / agent | current record per host |
| `validation` | ad hoc | manual only | explicit intrusive record |

## Guardrails

- A scheduled run must check the authorization record's window **inside the
  job**, not only when the schedule was created.
- If a record is missing, expired, or revoked, the job exits non-zero without
  contacting the target.
- Intrusive profiles are never scheduled.

## Example cron

```cron
# Weekly network baseline, Monday 02:00
0 2 * * 1  /home/secops/secops/scripts/run-profile.sh network-baseline >> /home/secops/out/cron.log 2>&1

# Nightly container re-scan against fresh feeds
0 3 * * *  /home/secops/secops/scripts/run-profile.sh container-supply-chain >> /home/secops/out/cron.log 2>&1
```

The wrapper script lives in the real `scripts/` directory and is indexed in
`../04-development/scripts.md`.
