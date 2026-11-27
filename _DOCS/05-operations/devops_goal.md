# DevOps goal

The measurable target for the operations layer. Keep it concrete: a goal that
cannot be tested is a wish.

## Goal

`SECOPS` is operable when a clean environment can be provisioned from code, a
release is deployable and rollback-able with documented commands, targets and
evidence are backed up and restorable, and the safety controls (scope, auth,
redaction) are verified on every deploy.

## Exit criteria

- [ ] A clean environment can be provisioned from code in `<time>`.
- [ ] A release is deployable and rollback-able with documented commands.
- [ ] Backups exist for the DB and evidence store; a restore has been exercised.
- [ ] Monitoring covers scope-deny rate, redaction failures, stuck scans, and
  authorization expiry, and alerts a human.
- [ ] Config/credential parity with local dev is checked automatically.
- [ ] A runbook exists for: scope-enforcement failure, evidence redaction
  failure, and a suspected unauthorized-scan incident.
- [ ] Negative security tests (unauthorized/out-of-scope/private-range) run in CI
  and gate deploy.

## Non-goals (for now)

- Multi-region active/active.
- Running the scanner as a public internet service for anonymous users.
- Automatic remediation of findings on targets (mutating the target is out of
  scope).
