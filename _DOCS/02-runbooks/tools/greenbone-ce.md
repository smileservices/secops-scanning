# Greenbone Community Edition runbook

**Tool:** `tool-greenbone-ce`
**Goal:** install Greenbone CE and run a first network scan.
**Authorization:** required — network range and ports.
**Cadence:** weekly.
**Evidence sink:** exported report under `out/greenbone/`, imported to DefectDojo.

> Authorize first. Never scan a range you do not own or have written permission
> to test.

## 1. Prerequisites

- Docker Engine + Compose plugin.
- 4 vCPU, 8 GB RAM, 40 GB disk (the feed is large).
- The target range recorded in an authorization record.

## 2. Install

```sh
mkdir -p ~/secops/stacks && cd ~/secops/stacks
git clone https://github.com/greenbone/greenbone-community-container.git
cd greenbone-community-container
git checkout <pinned-release-tag>
docker compose pull
docker compose up -d
```

Pin a release tag; do not track `latest`. The compose file layout changes
between releases, so record the tag you tested in
`../../04-development/log.md`.

## 3. Run

```sh
docker compose logs -f gvmd   # wait for the feed sync to finish
```

Open `https://127.0.0.1` (the first-boot admin password is printed in the
`gvmd` logs). Create a target and a task in the UI, or drive it with `gvm-cli`
once credentials are configured.

## 4. Verify

```sh
docker compose ps
docker compose exec -T gvmd gvmd --get-users
```

## 5. Evidence and retention

- Export the report (PDF/XML) to `out/greenbone/`.
- Import the report into DefectDojo; keep the raw export with the engagement.
- Redact target credentials from the report before sharing.

## 6. Cleanup

```sh
docker compose down          # keep volumes if the feed should persist
docker compose down -v       # destroys the feed; only for a clean rebuild
```

## 7. Notes

- The first feed sync can take longer than an hour.
- Credentialed scans need a dedicated least-privilege account, never a personal
  admin login.
- Greenbone's default scan config is broad; start with a host-discovery and a
  targeted config before a full-and-fast run.

## Links

- Tool entry: [greenbone-ce](../../01-catalogue/tools/network/greenbone-ce.md)
- Profile: [network-baseline](../profiles/network-baseline.md)
