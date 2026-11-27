# host-setup runbook

**Goal:** a reproducible base host for every scanning profile.
**Authorization:** none — this only prepares the host.
**Cadence:** once per host, then on OS upgrade.
**Evidence sink:** n/a

## 1. Prerequisites

- Debian 12+ or Ubuntu 24.04+, 4 vCPU, 8 GB RAM, 100 GB disk.
- A dedicated unprivileged user (`secops`) with sudo.
- Docker Engine + Compose plugin.

## 2. Install

```sh
sudo adduser --disabled-password --gecos "" secops
sudo usermod -aG sudo secops
sudo apt update
sudo apt install -y ca-certificates curl git jq unzip make
# Docker: follow the official install, then:
sudo systemctl enable --now docker
sudo usermod -aG docker secops
```

Create the workspace:

```sh
sudo -iu secops
mkdir -p ~/secops/{stacks,out,evidence,tools,wordlists}
```

## 3. Run

```sh
sudo -iu secops
cd ~/secops
git clone <this-repo> .
```

## 4. Verify

```sh
docker run --rm hello-world
docker compose version
python3 --version && go version && node --version
```

## 5. Evidence and retention

- Scanner output goes to `~/secops/out/<profile>/`.
- Promoted evidence goes to `~/secops/evidence/` and is referenced from the
  engagement record in `../06-compliance/authorization-records.md`.

## 6. Cleanup

- Remove throwaway lab containers and `out/` after the evidence is promoted.
- Do not delete `evidence/` without checking the retention rule.

## 7. Notes

- Never run scanners as root when they support an unprivileged user.
- Keep Docker and scanner versions pinned in `../04-development/log.md`.
