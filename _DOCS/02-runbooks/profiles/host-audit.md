# Host audit runbook

**Profile:** `profile-host-audit`
**Goal:** host hardening, endpoint telemetry, and compliance checks.
**Authorization:** required for hosts you do not operate.
**Cadence:** monthly audit + continuous telemetry.
**Evidence sink:** audit reports + agent logs; restrict access.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- `lynis`, `openscap-scanner`, `scap-security-guide`, `osquery`.
- For Wazuh: Docker Engine + Compose, and agent hosts.

## 2. Install

```sh
sudo apt install -y lynis openscap-scanner scap-security-guide osquery
docker compose -f ~/secops/stacks/wazuh/docker-compose.yml up -d
```

## 3. Run

```sh
mkdir -p out/host
sudo lynis audit system --quick | tee out/host/lynis.txt
sudo oscap xccdf eval --profile cis --results out/host/oscap.xml \
  /usr/share/xml/scap/ssg/content/ssg-<os>-xccdf.xml
osqueryi "select name, version from os_version;"
```

## 4. Verify

```sh
lynis --version
oscap --version
docker compose -f ~/secops/stacks/wazuh/docker-compose.yml ps
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Stop the Wazuh stack if it is not the long-running console.
- Remove temporary audit users and test agents.

## 7. Notes

- Agent telemetry is sensitive; restrict dashboard access.
- Do not run OpenSCAP remediation profiles without approval.

## Tool entries

- [Wazuh](../../01-catalogue/tools/host/wazuh.md)
- [Lynis](../../01-catalogue/tools/host/lynis.md)
- [OpenSCAP](../../01-catalogue/tools/host/openscap.md)
- [osquery](../../01-catalogue/tools/host/osquery.md)
- [Velociraptor](../../01-catalogue/tools/host/velociraptor.md)
- [Falco](../../01-catalogue/tools/host/falco.md)
