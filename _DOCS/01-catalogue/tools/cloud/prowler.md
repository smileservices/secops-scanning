---
id: tool-prowler
name: Prowler
capability: cloud-posture
tenable_equivalent: Tenable Cloud Security
licence: Apache-2.0
self_hosted: true
intrusive: false
install: pipx
version_tested: ""
runbook: ../../../02-runbooks/profiles/cloud-posture.md
script: none
status: proposed
updated: 2026-11-27
---

# Prowler

Multi-cloud security and compliance checks across AWS, Azure, GCP, and Kubernetes.

## Why it is in the catalogue

Maps to **Cloud, Kubernetes and IaC posture** and is used in the
[`cloud-posture.md` profile runbook](../../../02-runbooks/profiles/cloud-posture.md).

## Safety

Read-only cloud API calls; use least-privilege read credentials.

## Links

- Runbook: [`profiles/cloud-posture.md`](../../../02-runbooks/profiles/cloud-posture.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
