# GDPR / privacy posture

High-level privacy position for `SECOPS`. Detailed processing records live in
`data-inventory.md` and `retention-schedule.md`.

## Roles

- **Scanner operator** = controller for engagement metadata and audit; likely a
  **processor** of the target data captured in findings/evidence, on behalf of
  the engagement owner.
- **Engagement owner** = controller of the target and its data.
- Whether we are controller or processor of evidence is **open** (OQ-13).

## Lawful basis

- Contacting a target: **consent/permission evidenced by the authorization
  record** (see `authorization-records.md`). Not legitimate interest, not
  "publicly reachable".
- Capturing evidence: processing necessary to provide the security service,
  limited to what proves the finding.

## Data minimisation

- Capture only the request/response needed to prove a finding.
- Redact credentials, tokens, and personal data not needed for proof.
- Prefer hashes/identifiers over payloads in audit and logs.

## Subject rights

- Access/erasure requests are handled by the engagement owner; the scanner
  supports locating and redacting/erasing evidence while preserving audit.
- Erasure never deletes the authorization record or the audit that a scan
  occurred.

## Cross-border

- Evidence and credentials must not leave the deployment region without an
  explicit decision and DPA.

## Open questions

- [ ] Controller vs. processor for evidence — OQ-13, blocker.
