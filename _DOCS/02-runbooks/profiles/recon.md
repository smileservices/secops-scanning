# Reconnaissance runbook

**Profile:** `profile-recon`
**Goal:** map the external attack surface of an authorized domain.
**Authorization:** required before active probing; passive OSINT still respects policy.
**Cadence:** monthly.
**Evidence sink:** host/endpoint inventory, feeds network-baseline.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- Go toolchain, `pipx`, Docker.
- The authorized domain and a written scope.

## 2. Install

```sh
go install github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest
go install github.com/projectdiscovery/httpx/cmd/httpx@latest
go install github.com/projectdiscovery/naabu/v2/cmd/naabu@latest
go install github.com/projectdiscovery/katana/cmd/katana@latest
pipx install theHarvester
docker compose -f ~/secops/stacks/spiderfoot/docker-compose.yml up -d
```

## 3. Run

```sh
export DOMAIN="<authorized-domain>"
mkdir -p out/recon
subfinder -d "$DOMAIN" -silent > out/recon/subs.txt
httpx -l out/recon/subs.txt -silent -o out/recon/live.txt
naabu -l out/recon/live.txt -top-ports 1000 -o out/recon/ports.txt
katana -list out/recon/live.txt -silent -o out/recon/urls.txt
```

## 4. Verify

```sh
wc -l out/recon/*.txt
httpx -l out/recon/live.txt -silent -status-code | head
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Stop SpiderFoot containers after the run.
- Keep the endpoint inventory as the input to the next profile.

## 7. Notes

- Prefer passive sources first; active enumeration needs authorization.
- Do not feed personal data from OSINT into analytics or logs.

## Tool entries

- [Amass](../../01-catalogue/tools/recon/amass.md)
- [Subfinder](../../01-catalogue/tools/recon/subfinder.md)
- [httpx](../../01-catalogue/tools/recon/httpx.md)
- [Naabu](../../01-catalogue/tools/recon/naabu.md)
- [Katana](../../01-catalogue/tools/recon/katana.md)
- [theHarvester](../../01-catalogue/tools/recon/theharvester.md)
- [SpiderFoot](../../01-catalogue/tools/recon/spiderfoot.md)
- [Recon-ng](../../01-catalogue/tools/recon/recon-ng.md)
