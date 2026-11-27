# deployment

## Topology

| Environment | Host(s) | Purpose | Target data |
|---|---|---|---|
| local | developer machine | development + dev target | synthetic (Juice Shop) |
| staging | `<host>` | pre-production verification | synthetic target only |
| production | `<host>` | real engagements | real (encrypted) |

## Environments

For each environment, record:

- **Config source** — env file / secret manager path / IaC module.
- **Differences from local** — deliberate pins that must match or are
  intentionally different (see `../../03-runtime/environments.md`).
- **Access** — who can deploy and how.
- **Backups** — DB and evidence store, frequency, and restore test.

## Release procedure

1. `<build and tag>`
2. `<run migrations>`
3. `<deploy>`
4. `<smoke checks: console, API health, egress deny test>`
5. `<rollback procedure and trigger>`

## Config / credential parity checklist

- [ ] Scope enforcement is enabled (never bypassed).
- [ ] Authorization preflight is enabled.
- [ ] Evidence redaction is enabled.
- [ ] `SECOPS_ALLOW_PRIVATE_TARGETS` is **unset** in production.
- [ ] Target credentials are distinct and least-privilege.
- [ ] Rate budget / concurrency pins match the documented values.
