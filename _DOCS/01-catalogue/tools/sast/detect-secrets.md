---
id: tool-detect-secrets
name: detect-secrets
capability: sast-sca-secrets
tenable_equivalent: none (not covered by Tenable VM)
licence: Apache-2.0
self_hosted: true
intrusive: false
install: pipx
version_tested: ""
runbook: ../../../02-runbooks/profiles/source-code.md
script: none
status: proposed
updated: 2026-11-27
---

# detect-secrets

Secret detection with baseline files.

## Why it is in the catalogue

Maps to **SAST, SCA and secret scanning** and is used in the
[`source-code.md` profile runbook](../../../02-runbooks/profiles/source-code.md).

## Safety

May surface real secrets; treat output as sensitive.

## Links

- Runbook: [`profiles/source-code.md`](../../../02-runbooks/profiles/source-code.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
