---
id: tool-arkime
name: Arkime
capability: network-monitor
tenable_equivalent: none (not covered by Tenable VM)
licence: Apache-2.0
self_hosted: true
intrusive: false
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/profiles/network-monitoring.md
script: none
status: proposed
updated: 2026-11-27
---

# Arkime

Large-scale packet capture and search.

## Why it is in the catalogue

Maps to **Network security monitoring** and is used in the
[`network-monitoring.md` profile runbook](../../../02-runbooks/profiles/network-monitoring.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/network-monitoring.md`](../../../02-runbooks/profiles/network-monitoring.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
