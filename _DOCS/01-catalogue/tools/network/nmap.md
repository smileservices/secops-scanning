---
id: tool-nmap
name: Nmap
capability: network-vuln-scan
tenable_equivalent: Nessus / Tenable VM
licence: Nmap Public Source Licence
self_hosted: true
intrusive: false
install: apt
version_tested: ""
runbook: ../../../02-runbooks/profiles/network-baseline.md
script: none
status: proposed
updated: 2026-11-27
---

# Nmap

Port, service, and OS discovery with NSE scripts; the base layer for most network scans.

## Why it is in the catalogue

Maps to **Network vulnerability scanning** and is used in the
[`network-baseline.md` profile runbook](../../../02-runbooks/profiles/network-baseline.md).

## Safety

Discovery is read-only; NSE scripts can be intrusive.

## Links

- Runbook: [`profiles/network-baseline.md`](../../../02-runbooks/profiles/network-baseline.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
