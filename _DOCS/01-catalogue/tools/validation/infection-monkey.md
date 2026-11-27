---
id: tool-infection-monkey
name: Infection Monkey
capability: validation
tenable_equivalent: none (exploit validation)
licence: GPL-3.0
self_hosted: true
intrusive: true
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/profiles/validation.md
script: none
status: proposed
updated: 2026-11-27
---

# Infection Monkey

Breach and attack simulation.

## Why it is in the catalogue

Maps to **Validation and exploitation (authorized only)** and is used in the
[`validation.md` profile runbook](../../../02-runbooks/profiles/validation.md).

## Safety

Intrusive. Authorized lab targets only; never include this in a default profile.

## Links

- Runbook: [`profiles/validation.md`](../../../02-runbooks/profiles/validation.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
