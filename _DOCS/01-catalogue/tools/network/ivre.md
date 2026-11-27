---
id: tool-ivre
name: IVRE
capability: network-vuln-scan
tenable_equivalent: Nessus / Tenable VM
licence: GPL-3.0
self_hosted: true
intrusive: false
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/profiles/network-baseline.md
script: none
status: proposed
updated: 2026-11-27
---

# IVRE

Self-hosted network recon framework that ingests Nmap and Zeek data into a searchable web UI.

## Why it is in the catalogue

Maps to **Network vulnerability scanning** and is used in the
[`network-baseline.md` profile runbook](../../../02-runbooks/profiles/network-baseline.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/network-baseline.md`](../../../02-runbooks/profiles/network-baseline.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
