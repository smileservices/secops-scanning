---
id: tool-trivy
name: Trivy
capability: container-scan
tenable_equivalent: Tenable Container Security
licence: Apache-2.0
self_hosted: true
intrusive: false
install: binary
version_tested: ""
runbook: ../../../02-runbooks/profiles/container-supply-chain.md
script: none
status: proposed
updated: 2026-11-27
---

# Trivy

One scanner for images, filesystems, IaC, secrets, and SBOMs.

## Why it is in the catalogue

Maps to **Containers, images and SBOM** and is used in the
[`container-supply-chain.md` profile runbook](../../../02-runbooks/profiles/container-supply-chain.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/container-supply-chain.md`](../../../02-runbooks/profiles/container-supply-chain.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
