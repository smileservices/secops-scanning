---
id: tool-mobsf
name: MobSF
capability: web-dast
tenable_equivalent: Tenable Web App Scanning
licence: GPL-3.0
self_hosted: true
intrusive: false
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/profiles/web-app.md
script: none
status: proposed
updated: 2026-11-27
---

# MobSF

Mobile app (APK/IPA) static and dynamic analysis.

## Why it is in the catalogue

Maps to **Web and API dynamic scanning** and is used in the
[`web-app.md` profile runbook](../../../02-runbooks/profiles/web-app.md).

## Safety

Analyses untrusted apps; run in an isolated container.

## Links

- Runbook: [`profiles/web-app.md`](../../../02-runbooks/profiles/web-app.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
