---
id: tool-wazuh
name: Wazuh
capability: host-audit
tenable_equivalent: Nessus credentialed audit (partial)
licence: GPL-2.0
self_hosted: true
intrusive: false
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/tools/wazuh.md
script: none
status: proposed
updated: 2026-11-27
---

# Wazuh

Self-hosted HIDS/SIEM/XDR with agents, manager, and dashboard.

## Why it is in the catalogue

Maps to **Host, endpoint and compliance** and is used in the
[`wazuh.md` profile runbook](../../../02-runbooks/tools/wazuh.md).

## Safety

Agent data is sensitive; restrict dashboard and API access.

## Links

- Runbook: [`tools/wazuh.md`](../../../02-runbooks/tools/wazuh.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
