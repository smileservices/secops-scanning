---
id: tool-faraday
name: Faraday
capability: vuln-management
tenable_equivalent: Tenable.sc / Tenable VM console
licence: GPL-3.0
self_hosted: true
intrusive: false
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/profiles/vuln-management.md
script: none
status: proposed
updated: 2026-11-27
---

# Faraday

Pentest and vulnerability management platform with workspaces and multi-tool import.

## Why it is in the catalogue

Maps to **Vulnerability management** and is used in the
[`vuln-management.md` profile runbook](../../../02-runbooks/profiles/vuln-management.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/vuln-management.md`](../../../02-runbooks/profiles/vuln-management.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
