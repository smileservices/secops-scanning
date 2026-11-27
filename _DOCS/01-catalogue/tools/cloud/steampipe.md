---
id: tool-steampipe
name: Steampipe
capability: cloud-posture
tenable_equivalent: Tenable Cloud Security
licence: AGPL-3.0
self_hosted: true
intrusive: false
install: binary
version_tested: ""
runbook: ../../../02-runbooks/profiles/cloud-posture.md
script: none
status: proposed
updated: 2026-11-27
---

# Steampipe

Query cloud APIs with SQL; security mods expose misconfigurations.

## Why it is in the catalogue

Maps to **Cloud, Kubernetes and IaC posture** and is used in the
[`cloud-posture.md` profile runbook](../../../02-runbooks/profiles/cloud-posture.md).

## Safety

Read-only cloud API calls; use least-privilege read credentials.

## Links

- Runbook: [`profiles/cloud-posture.md`](../../../02-runbooks/profiles/cloud-posture.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
