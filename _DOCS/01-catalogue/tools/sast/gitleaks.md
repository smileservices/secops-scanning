---
id: tool-gitleaks
name: Gitleaks
capability: sast-sca-secrets
tenable_equivalent: none (not covered by Tenable VM)
licence: MIT
self_hosted: true
intrusive: false
install: binary
version_tested: ""
runbook: ../../../02-runbooks/profiles/source-code.md
script: none
status: proposed
updated: 2026-11-27
---

# Gitleaks

Secret scanning for git history and working trees.

## Why it is in the catalogue

Maps to **SAST, SCA and secret scanning** and is used in the
[`source-code.md` profile runbook](../../../02-runbooks/profiles/source-code.md).

## Safety

May surface real secrets; treat output as sensitive.

## Links

- Runbook: [`profiles/source-code.md`](../../../02-runbooks/profiles/source-code.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
