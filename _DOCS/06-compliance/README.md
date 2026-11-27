# 06-compliance

Legal, privacy, and compliance artefacts for `SECOPS`. Keep the **data
inventory** and the **authorization record** authoritative: together they turn
"we scan responsibly" into a checkable claim.

## Suggested files

| File | Covers |
|---|---|
| `authorization-records.md` | What a valid authorization is, evidence, and audit |
| `data-inventory.md` | Every store/column with target or personal data, purpose, retention |
| `retention-schedule.md` | How long each class of data (evidence, findings, audit) is kept |
| `gdpr.md` | Lawful basis, controller/processor role, subject rights |
| `breach-runbook.md` | Detection, containment, notification |
| `erasure-runbook.md` | How an erasure request is executed and proven |
| `processor-dpas.md` | Third-party processors and DPA status |

## Rules

- A new personal-data or target-data column requires an inventory entry in the
  same change (guard G26).
- Append-only/audit data has an explicit legal basis and retention rule.
- **An authorization record is the lawful basis for contacting a target.** If it
  is missing, expired, or does not match the scope, the scan is not lawful — no
  policy setting can override that.
- Test and fixture data is synthetic (guard G27); the only non-synthetic dev
  target is the intentionally vulnerable Juice Shop.
- Erasure workflows are audited; the audit record itself is retained.

## Open questions

- [ ] Are we a controller or a processor of the target data captured in
  evidence? — OQ-13, blocker.
- [ ] How long may evidence be retained given it can contain target PII? — OQ-9.
