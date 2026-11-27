# Zeek runbook

**Tool:** `tool-zeek`
**Goal:** capture and log network traffic on an authorized interface.
**Authorization:** required for any network you do not own.
**Cadence:** continuous while the lab is active.
**Evidence sink:** Zeek logs (and optional PCAP), retained per data policy.

> Authorize first. Captured traffic can contain personal data.

## 1. Prerequisites

- A capture interface fed by a mirror/TAP, not the management NIC.
- The network scope and retention window recorded in an authorization record.

## 2. Install

```sh
sudo apt update
sudo apt install -y zeek
zeek -v
```

## 3. Run

```sh
export IFACE="<capture-interface>"
sudo zeek -i "$IFACE" local
```

Zeek writes `conn.log`, `dns.log`, `http.log`, and others into the working
directory under `log/`.

## 4. Verify

```sh
zeek -v
ls -l log/conn.log log/dns.log
zeek-cut id.orig_h id.resp_h proto < log/conn.log | head
```

## 5. Evidence and retention

- Archive `log/` to `out/zeek/<date>/` and record the retention window.
- If PCAP is also captured, treat it as the most sensitive artifact.
- Redact or restrict logs that contain URLs, credentials, or personal data.

## 6. Cleanup

```sh
sudo pkill zeek
# Stop the capture interface / mirror after the session.
```

## 7. Notes

- Zeek is passive; it does not send traffic to the target.
- Do not run it on an interface that also carries management traffic.
- Pair it with Suricata when you need signature alerts as well as logs.

## Links

- Tool entry: [zeek](../../01-catalogue/tools/network-monitoring/zeek.md)
- Profile: [network-monitoring](../profiles/network-monitoring.md)
