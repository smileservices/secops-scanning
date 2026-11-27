---
id: tool-nuclei
name: Nuclei
capability: network-vuln-scan
tenable_equivalent: Nessus / Tenable VM
licence: MIT
self_hosted: true
intrusive: false
install: binary
version_tested: ""
runbook: ../../../02-runbooks/profiles/network-baseline.md
script: none
status: proposed
updated: 2026-11-27
---

# Nuclei

Fast template-driven scanner for CVEs, exposures, and misconfigurations.

## Why it is in the catalogue

Maps to **Network vulnerability scanning** and is used in the
[`network-baseline.md` profile runbook](../../../02-runbooks/profiles/network-baseline.md).

## Safety

Read-only with default templates; some templates are intrusive — check tags before use.

## Links

- Runbook: [`profiles/network-baseline.md`](../../../02-runbooks/profiles/network-baseline.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
