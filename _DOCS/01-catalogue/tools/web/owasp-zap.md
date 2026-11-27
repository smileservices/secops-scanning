---
id: tool-owasp-zap
name: OWASP ZAP
capability: web-dast
tenable_equivalent: Tenable Web App Scanning
licence: Apache-2.0
self_hosted: true
intrusive: false
install: docker-compose
version_tested: ""
runbook: ../../../02-runbooks/profiles/web-app.md
script: none
status: proposed
updated: 2026-11-27
---

# OWASP ZAP

Crawl, active/passive scan, and API testing; the reference OSS DAST.

## Why it is in the catalogue

Maps to **Web and API dynamic scanning** and is used in the
[`web-app.md` profile runbook](../../../02-runbooks/profiles/web-app.md).

## Safety

Read-only by default. Run only against targets you own or are authorized to test, and follow the profile runbook.

## Links

- Runbook: [`profiles/web-app.md`](../../../02-runbooks/profiles/web-app.md)
- Profile registry: [profiles.md](../../profiles.md)
- Catalogue row: [catalogue.md](../../catalogue.md)
