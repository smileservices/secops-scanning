# Secrets and target credentials

The scanner holds two distinct classes of secret:

1. **Scanner secrets** — DB passwords, API signing keys, tenant tokens.
2. **Target credentials** — login/API creds used for authenticated scanning.

**Never record a secret value in this file or anywhere in the repo.**

## Scanner secrets

| Environment | Source | Notes |
|---|---|---|
| local | `_DEV/.env` (gitignored) | throwaway values |
| staging | secret manager `<path>` | distinct from production |
| production | secret manager `<path>` | restricted, rotation plan |

## Target credentials

| Property | Requirement |
|---|---|
| At rest | Encrypted; stored in the secret manager, referenced by `credentials_meta` path |
| In use | Injected only into the scan job, fetched by egress, never persisted in DB |
| In logs | Never — not even at debug |
| In evidence | Redacted before storage; if redaction fails, no finding |
| Scope | One credential per target/engagement; cannot be reused across tenants |

## Rotation

- Rotating a scanner secret must not require a code change.
- Rotating a target credential is an owner action; scans that need it fail with a
  clear reason until updated.

## Rules

- Least privilege: each service reads only the secret paths it needs.
- Test fixtures use synthetic credentials only.
- A CI token is a secret: scoped, expiring, and revocable.

## Open questions

- [ ] Whether target credentials are stored centrally or fetched per scan from an
  owner-provided vault — OQ-2, blocker.
