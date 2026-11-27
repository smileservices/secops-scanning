---
id: tool-greenbone-ce
name: Greenbone Community Edition (OpenVAS)
capability: network-vuln-scan
tenable_equivalent: Nessus / Tenable VM
licence: GPL-2.0 / AGPL-3.0
self_hosted: true
intrusive: false
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/tools/greenbone-ce.md
script: none
status: proposed
updated: 2026-11-27
---

# Greenbone Community Edition (OpenVAS)

Open-source vulnerability management platform and the closest OSS Nessus alternative; runs credentialed and unauthenticated network scans.

## Why it is in the catalogue

Maps to **Network vulnerability scanning** and is used in the
[`greenbone-ce.md` profile runbook](../../../02-runbooks/tools/greenbone-ce.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`tools/greenbone-ce.md`](../../../02-runbooks/tools/greenbone-ce.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
