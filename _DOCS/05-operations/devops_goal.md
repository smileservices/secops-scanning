# DevOps goal

The measurable target for the operations layer. Keep it concrete: a goal that
cannot be tested is a wish.

## Goal

A fresh host can be provisioned from `02-runbooks/host-setup.md` and run any
catalogue profile end to end — from authorization check to stored evidence — in
under an hour, with every tool version and feed date recorded.

## Exit criteria

- [ ] A clean host is provisioned from the host-setup runbook in under an hour.
- [ ] Each profile has a runbook that executes end to end.
- [ ] A run refuses to start without a current authorization record.
- [ ] Feed/data updates are scheduled and their last success is visible.
- [ ] Evidence is stored in the documented sink with a retention rule.
- [ ] Tool versions are pinned and recorded in `04-development/log.md`.
- [ ] `scripts/validate_catalogue.py` passes in CI.

## Non-goals (for now)

- A web console for the catalogue; the docs are the interface.
- Continuous scanning of third-party assets.
- Exploitation outside an isolated, explicitly authorized lab.
