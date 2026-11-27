# Secrets and credentials in the runtime

Where secrets come from and who may read them. **Never record a secret value in
this file or anywhere in the repo.** Target credentials are covered in depth in
[`../02-architecture/infrastructure/secrets.md`](../02-architecture/infrastructure/secrets.md).

## Sources

| Environment | Source | Notes |
|---|---|---|
| local | `_DEV/.env` (gitignored) | throwaway values; synthetic target creds |
| staging | secret manager `<path>` | distinct from production |
| production | secret manager `<path>` | restricted access, rotation plan |

## Inventory

| Secret | Purpose | Read by | Rotation |
|---|---|---|---|
| `DATABASE_URL` | Postgres access | API, orchestrator, worker, findings | manual, on change |
| `SESSION_SIGNING_KEY` | sign console sessions | API | automatic, 90 days |
| `AUTH_TOKEN_SIGNING_KEY` | sign authorization records | API, egress | automatic, 90 days |
| `CI_TOKEN_PEPPER` | hash CI tokens at rest | API | manual, on compromise |
| target credentials | authenticated scanning | egress only | owner-controlled |

## Rules

- Secrets are injected at runtime; never committed, never logged.
- A service can read only the secrets it needs (least privilege).
- **Target credentials are read only by egress**, never by workers or the API.
- Rotating a secret must be possible without editing code.
- Test fixtures use synthetic credentials only.
- `SECOPS_ALLOW_PRIVATE_TARGETS` is a *safety switch*, not a secret — it is set
  only in local and is documented in `environments.md`.
