# Stakeholders and roles

Who uses `SECOPS`, what each needs, and the authority each holds.

| Actor | Role | Needs | Authority |
|---|---|---|---|
| Engagement owner | The person accountable for a client/app engagement | Define targets, attach authorization, see all findings | Owns the authorization record; can start scans |
| Security engineer | Runs and triages scans | Start scans, read evidence, triage findings | Cannot widen scope or edit authorization |
| Developer | Consumes results in CI or the console | Read findings, remediation, replay evidence | Read-only in the console |
| CI system | Automated pipeline actor | Trigger scans, poll status, read severity gate | Scoped API token per engagement |
| Auditor | Internal/external reviewer | Prove who scanned what, when, with what permission | Read-only audit trail |
| Target owner | Owner of the system being scanned | Be scanned only under valid, agreed authorization | Grants/withdraws authorization |

## Invariants tied to roles

- Only the **engagement owner** may create or revoke an authorization record.
- A **CI token** can start scans but cannot change target scope or authorization.
- **Evidence** is readable only by members of the owning engagement.
- **Audit records** are readable by auditors but immutable to everyone.
