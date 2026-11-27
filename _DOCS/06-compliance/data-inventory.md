# Data inventory

Every store/column that holds target data, credentials metadata, evidence, or
personal data. A new such column requires an entry here in the same change
(guard G26).

| Data | Category | Store | Purpose | Personal data? | Retention | Notes |
|---|---|---|---|---|---|---|
| Engagement, target names | Metadata | Postgres | Organize work | Possibly (org names) | while engagement active | Tenant-scoped |
| Scope rules + digest | Metadata | Postgres | Enforce scope | No | while target active | Append-only edits |
| Authorization records | Legal/audit | Postgres + secret store | Lawful basis | Possibly (names) | legal retention | Encrypted artifact |
| Scan records | Metadata | Postgres | History | No | per retention | Tenant-scoped |
| Endpoint inventory | Target data | Postgres | Crawl result | Possibly (URLs with ids) | per retention | May reveal app structure |
| Findings | Target data | Postgres | Results | Possibly | per retention | Severity/CWE/location |
| Observations | Target data | Postgres | Audit of unverified | Possibly | shorter | Not surfaced as findings |
| Evidence (request/response) | **Sensitive target data** | Object store | Proof | Possibly (PII/secrets) | per retention | Redacted, encrypted, immutable |
| Target credentials | **Secret** | Secret manager | Authenticated scanning | Possibly | while needed | Never in DB/logs |
| Audit events | Audit | Postgres | Accountability | Possibly (actor ids) | legal retention | Append-only, no secrets |
| Console logs | Operational | Log store | Debug/ops | No (metadata only) | short | Never bodies/tokens |

## Rules

- Evidence is the highest-risk data: it must be redacted before storage and
  follow `retention-schedule.md`.
- Credentials appear only in the secret manager; `credentials_meta` stores the
  path, never the value.
- Logs are metadata-only; a payload in a log is a defect.
