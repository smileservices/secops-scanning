---
id: tool-retire-js
name: Retire.js
capability: sast-sca-secrets
tenable_equivalent: none (not covered by Tenable VM)
licence: OSS
self_hosted: true
intrusive: false
install: npm
version_tested: ""
runbook: ../../../02-runbooks/profiles/source-code.md
script: none
status: proposed
updated: 2026-11-27
---

# Retire.js

Detects vulnerable JavaScript libraries.

## Why it is in the catalogue

Maps to **SAST, SCA and secret scanning** and is used in the
[`source-code.md` profile runbook](../../../02-runbooks/profiles/source-code.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/source-code.md`](../../../02-runbooks/profiles/source-code.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
