# Environments

| Environment | Purpose | Data | Access |
|---|---|---|---|
| local lab | development and testing | synthetic, throwaway | the operator |
| shared scan host | scheduled scans of authorized targets | real findings + evidence | restricted |
| CI | SAST/SCA/secrets and IaC on pull requests | source code + SARIF | repo access |

## Per-environment configuration

For each environment, record:

- Where configuration comes from (env file / secret manager / CI variables).
- Which pins must match the shared host exactly (tool versions, feed dates).
- Which values are intentionally different and why.
- Which authorization records apply.

## Parity checklist

- [ ] Tool versions match `04-development/log.md` or the runbook pin.
- [ ] Feed/data update date is recorded.
- [ ] The authorization record is current for the target.
- [ ] Secrets come from the documented path, not a shell history.
- [ ] Evidence is written to the documented sink.

## Promotion

`local lab → shared scan host`, with the same pinned tool versions. A tool is
promoted only after a local run against an authorized target is logged.
