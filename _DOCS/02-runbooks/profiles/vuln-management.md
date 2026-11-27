# Vulnerability management runbook

**Profile:** `profile-vuln-management`
**Goal:** aggregate, deduplicate, and triage findings from every profile.
**Authorization:** not a scanner; it inherits the data-handling rules.
**Cadence:** continuous.
**Evidence sink:** DefectDojo is the evidence store.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- Docker Engine + Compose plugin.
- A defined engagement and product in DefectDojo.

## 2. Install

```sh
docker compose -f ~/secops/stacks/defectdojo/docker-compose.yml up -d
docker compose -f ~/secops/stacks/dependency-track/docker-compose.yml up -d
```

## 3. Run

```sh
export DD_URL="http://127.0.0.1:8080"
export DD_TOKEN="<api-token>"
# Import a scanner report (scan_type must match the tool's parser):
curl -sS -X POST "$DD_URL/api/v2/import-scan/" \
  -H "Authorization: Token $DD_TOKEN" \
  -F "scan_type=ZAP Scan" -F "file=@out/web/zap.json" \
  -F "engagement=<engagement-id>" -F "active=true" -F "verified=false"
```

## 4. Verify

```sh
curl -sS "$DD_URL/api/v2/findings/?limit=1" \
  -H "Authorization: Token $DD_TOKEN" | jq .
docker compose -f ~/secops/stacks/defectdojo/docker-compose.yml ps
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Stop the stack if it is not the long-running console.
- Do not delete engagements without checking retention.

## 7. Notes

- Findings are sensitive; restrict access to the console.
- Map each scanner to the correct DefectDojo `scan_type`.

## Tool entries

- [DefectDojo](../../01-catalogue/tools/vuln-management/defectdojo.md)
- [Faraday](../../01-catalogue/tools/vuln-management/faraday.md)
- [Dependency-Track](../../01-catalogue/tools/vuln-management/dependency-track.md)
- [TheHive](../../01-catalogue/tools/vuln-management/thehive.md)
- [Cortex](../../01-catalogue/tools/vuln-management/cortex.md)
