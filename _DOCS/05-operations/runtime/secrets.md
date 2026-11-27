# Secrets

Where secrets come from and who may read them. **Never record a secret value in
this file or anywhere in the repo.**

## Sources

| Environment | Source | Notes |
|---|---|---|
| local lab | `~/secops/.env` (gitignored) | throwaway credentials |
| shared scan host | secret manager `<path>` | restricted, rotation plan |
| CI | CI secret store | scoped per repository |

## Inventory

| Secret | Purpose | Read by | Rotation |
|---|---|---|---|
| Target login | authenticated scans | the profile's scanner | per engagement |
| Cloud read key | `cloud-posture` read-only checks | Prowler/ScoutSuite/Steampipe | 90 days |
| DefectDojo API token | findings import | the run wrapper | 90 days |
| Feed key | vendor feed (if any) | the feed updater | per vendor |
| SSH key | scan-host access | the operator | 90 days |

## Rules

- Secrets are injected at runtime; never committed, never logged, never in
  evidence.
- A scanner gets only the credentials its profile needs (least privilege).
- Cloud keys are read-only by default.
- Target credentials are per engagement and revoked when the record expires.
- Rotating a secret must be possible without editing a runbook.
- Test fixtures use synthetic credentials only.
