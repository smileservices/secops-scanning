---
id: tool-nikto
name: Nikto
capability: web-dast
tenable_equivalent: Tenable Web App Scanning
licence: GPL-2.0
self_hosted: true
intrusive: false
install: apt
version_tested: ""
runbook: ../../../02-runbooks/profiles/web-app.md
script: none
status: proposed
updated: 2026-11-27
---

# Nikto

Web server misconfiguration and known-file scanner.

## Why it is in the catalogue

Maps to **Web and API dynamic scanning** and is used in the
[`web-app.md` profile runbook](../../../02-runbooks/profiles/web-app.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/web-app.md`](../../../02-runbooks/profiles/web-app.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
