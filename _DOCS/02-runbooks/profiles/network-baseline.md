# Network baseline runbook

**Profile:** `profile-network-baseline`
**Goal:** periodic network exposure scan of authorized ranges.
**Authorization:** required — scope is the IP range and ports.
**Cadence:** weekly, or on change to the range.
**Evidence sink:** Nmap/Nuclei output + Greenbone report, imported to DefectDojo.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- Docker Engine + Compose plugin.
- Nmap and Go toolchain installed.
- The target CIDR and port scope recorded in an authorization record.

## 2. Install

```sh
sudo apt update && sudo apt install -y nmap docker.io docker-compose-plugin
go install github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest
nuclei -update-templates
# Greenbone Community Edition (pin the release tag in the compose file)
docker compose -f ~/secops/stacks/greenbone/docker-compose.yml up -d
```

## 3. Run

```sh
export TARGET_CIDR="<authorized-cidr>"
mkdir -p out/network out/nuclei out/greenbone
nmap -sn "$TARGET_CIDR" -oG - | awk '/Up$/{print $2}' > out/network/hosts.txt
nmap -sV -T3 -iL out/network/hosts.txt -oA out/network/nmap
nuclei -l out/network/hosts.txt -severity critical,high -o out/nuclei/findings.txt
# Greenbone: create a target + task in the web UI, then export the report.
```

## 4. Verify

```sh
nmap --version
nuclei -validate
docker compose -f ~/secops/stacks/greenbone/docker-compose.yml ps
wc -l out/network/hosts.txt out/nuclei/findings.txt
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Stop the Greenbone stack if it was only needed for this run.
- Keep `out/network/` until the findings are triaged.

## 7. Notes

- Discovery is read-only; some Nuclei templates are intrusive, filter by tag.
- Greenbone feed sync must finish before the first scan.

## Tool entries

- [Greenbone CE](../../01-catalogue/tools/network/greenbone-ce.md)
- [Nmap](../../01-catalogue/tools/network/nmap.md)
- [Nuclei](../../01-catalogue/tools/network/nuclei.md)
- [IVRE](../../01-catalogue/tools/network/ivre.md)
