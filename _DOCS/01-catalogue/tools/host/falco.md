---
id: tool-falco
name: Falco
capability: host-audit
tenable_equivalent: Nessus credentialed audit (partial)
licence: Apache-2.0
self_hosted: true
intrusive: false
install: helm
version_tested: ""
runbook: ../../../02-runbooks/profiles/host-audit.md
script: none
status: proposed
updated: 2026-11-27
---

# Falco

Kubernetes runtime threat detection.

## Why it is in the catalogue

Maps to **Host, endpoint and compliance** and is used in the
[`host-audit.md` profile runbook](../../../02-runbooks/profiles/host-audit.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/host-audit.md`](../../../02-runbooks/profiles/host-audit.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
