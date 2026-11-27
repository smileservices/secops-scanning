# Feed and template updates

Scanners are only as current as their data. A stale feed is a silent false
negative.

| Tool | Data | Update | Cadence |
|---|---|---|---|
| Greenbone CE | NVT/SCAP/CERT feeds | container feed sync | daily |
| Nuclei | templates | `nuclei -update-templates` | daily |
| Trivy | vulnerability DB | `trivy image --download-db-only` | daily |
| Grype | vulnerability DB | `grype db update` | daily |
| OSV-Scanner | OSV database | bundled/online | per run |
| Prowler | checks | package upgrade | monthly |
| Suricata | rules | `suricata-update` | daily |
| Semgrep | registry rules | `semgrep --config auto` fetches latest | per run |
| Dependency-Track | NVD/OSV | scheduled analyzer | daily |

## Procedure

1. Update the data for the tool.
2. Re-run a known target or smoke check.
3. Record the data version and date in `../04-development/log.md`.
4. If a new critical CVE affects a tool, re-scan the relevant profile.

## Commands

```sh
nuclei -update-templates
trivy image --download-db-only
grype db update
sudo suricata-update
```

## Rules

- Pin the *tool* version; let the *data* update.
- A failed feed update is an operational incident: the last successful date must
  be visible.
- Do not run a scan believing the feed is current when the update failed.
