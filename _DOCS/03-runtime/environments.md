# Environments

| Environment | Purpose | Target data | Access |
|---|---|---|---|
| local | development + scanning an authorized Juice Shop | synthetic, throwaway | any developer |
| staging | pre-production verification | synthetic target only | deployers |
| production | real engagements | real (encrypted) | restricted |

## Per-environment configuration

For each environment, record:

- Where configuration comes from (env file / secret manager / IaC).
- Which pins must match production exactly (rate budget, evidence redaction,
  scope enforcement, authorization preflight).
- Which values are intentionally different and why.

## Deliberate differences

| Setting | local | production | Why |
|---|---|---|---|
| Private-range targets | allowed for the dev target only | denied unless explicitly authorized | SSRF safety |
| TLS | plain HTTP on localhost | real TLS | local only |
| Evidence retention | short/manual | per retention schedule | cost + privacy |
| Rate budget | small | tuned per target | protect real targets |
| Auth | seeded local accounts | SSO/real identity | local only |

## Parity checklist

- [ ] Scope enforcement is on in every environment (never a dev bypass).
- [ ] Authorization preflight is on in every environment.
- [ ] Evidence redaction is on in every environment.
- [ ] Target credentials are distinct per environment.
- [ ] Backup/restore has been exercised in this environment.

## Promotion

`local → staging → production`, with the same build artifact promoted, not
rebuilt. Configuration differences are reviewed against this file.
