# Network monitoring runbook

**Profile:** `profile-network-monitoring`
**Goal:** passive visibility into lab and authorized network traffic.
**Authorization:** required for any network you do not own.
**Cadence:** continuous while the lab is active.
**Evidence sink:** PCAP + Zeek/Suricata logs, retained per data-handling policy.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- A capture interface with a mirror/TAP (not the management NIC).
- Suricata and Zeek packages, or the Malcolm/Arkime compose stacks.

## 2. Install

```sh
sudo apt install -y suricata zeek
sudo suricata-update
# Optional full stacks:
docker compose -f ~/secops/stacks/malcolm/docker-compose.yml up -d
docker compose -f ~/secops/stacks/arkime/docker-compose.yml up -d
```

## 3. Run

```sh
export IFACE="<capture-interface>"
sudo suricata -i "$IFACE" -l /var/log/suricata
sudo zeek -i "$IFACE" local
# RITA consumes Zeek logs; point it at a completed capture set.
```

## 4. Verify

```sh
suricata -T -c /etc/suricata/suricata.yaml
zeek -v
ls -l /var/log/suricata/eve.json
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Stop capture before rotating disks; archive PCAPs if required.
- Do not leave a capture interface up after the lab session.

## 7. Notes

- Capture contains personal data; restrict access and retention.
- Suricata rules need a fresh `suricata-update` before each campaign.

## Tool entries

- [Suricata](../../01-catalogue/tools/network-monitoring/suricata.md)
- [Zeek](../../01-catalogue/tools/network-monitoring/zeek.md)
- [Security Onion](../../01-catalogue/tools/network-monitoring/security-onion.md)
- [Arkime](../../01-catalogue/tools/network-monitoring/arkime.md)
- [Malcolm](../../01-catalogue/tools/network-monitoring/malcolm.md)
- [RITA](../../01-catalogue/tools/network-monitoring/rita.md)
