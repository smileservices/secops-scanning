---
id: tool-<slug>
name: <tool name>
capability: <network-vuln-scan | vuln-management | container-scan | cloud-posture | web-dast | sast-sca-secrets | host-audit | network-monitor | recon | validation>
tenable_equivalent: <capability it maps to, or "none">
licence: <SPDX or short name>
self_hosted: true
intrusive: false
install: <docker-compose | binary | apt | pipx | helm | npm | package | iso>
version_tested: "<version>"
runbook: ../../../02-runbooks/<path>.md
script: <scripts/... or "none">
status: proposed
updated: <YYYY-MM-DD>
---

# <tool name>

One paragraph: what the tool does and the job it covers.

## Why it is in the catalogue

Which capability it fills, which profile uses it, and what it replaces.

## Safety

Default to read-only. State whether the tool is intrusive, what credentials it
needs, and what output may contain sensitive data.

## Links

- Runbook: `../../../02-runbooks/<path>.md`
- Profile registry: [profiles.md](profiles.md)
- Catalogue row: [catalogue.md](catalogue.md)
