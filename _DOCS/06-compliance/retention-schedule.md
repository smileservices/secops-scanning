# Retention schedule

How long each class of data is kept, and what deletes it. Retention is executed
by an audited job; manual deletion is not allowed outside an erasure workflow.

| Data class | Retention | Rationale | Deletion |
|---|---|---|---|
| Evidence (request/response) | `<period>` (OQ-9) | Proof of findings; may hold PII | Retention job; audited |
| Findings | until engagement closed + `<period>` | Remediation history | Retention job; audited |
| Observations | shorter than findings | Low value, higher volume | Retention job |
| Scan records | `<period>` | Accountability | Retention job |
| Audit events | longest / legal minimum | Prove lawful scanning | Legal hold; audited |
| Authorization records | legal minimum | Lawful basis evidence | Legal hold; audited |
| Console logs (metadata) | short | Debugging | Rolling |
| Backups | `<period>` | Disaster recovery | Rotation |

## Rules

- An erasure request may remove target PII from evidence while preserving the
  audit *record* (that a scan occurred), per `erasure-runbook.md` (when added).
- Retention periods are config, documented here; changing one is a decision.
- Evidence deletion must leave the finding and audit trail intact; the finding
  notes that evidence aged out.

## Open questions

- [ ] Evidence retention period vs. storage/privacy cost — OQ-9, non-blocker.
