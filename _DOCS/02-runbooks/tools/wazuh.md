# Wazuh runbook

**Tool:** `tool-wazuh`
**Goal:** install a single-node Wazuh stack and enroll an agent.
**Authorization:** required for hosts you do not operate.
**Cadence:** continuous telemetry; monthly audit.
**Evidence sink:** Wazuh alerts + agent logs; restricted access.

> Authorize first. Agent enrollment is remote instrumentation of a host.

## 1. Prerequisites

- Docker Engine + Compose plugin.
- 4 vCPU, 8 GB RAM, 50 GB disk.
- Written authorization for every host that will run an agent.

## 2. Install

```sh
mkdir -p ~/secops/stacks && cd ~/secops/stacks
git clone https://github.com/wazuh/wazuh-docker.git -b <pinned-release-tag>
cd wazuh-docker/single-node
docker compose -f generate-indexer-certs.yml run --rm generator
docker compose up -d
```

Pin the release tag and change the default dashboard password before exposing
the UI.

## 3. Run

Open `https://127.0.0.1` (default user `admin`; the default password is set in
the compose file). Change it immediately, then enroll the first agent from the
dashboard or with `manage_agents`.

## 4. Verify

```sh
docker compose ps
curl -k -u admin:<new-password> https://127.0.0.1:9200
docker compose logs --tail=50 wazuh.manager
```

## 5. Evidence and retention

- Alerts and agent logs stay in the Wazuh indexer.
- Export a case-relevant slice to `out/wazuh/` and reference it from the
  engagement record.
- Agent telemetry is sensitive; restrict dashboard and API access.

## 6. Cleanup

```sh
docker compose down          # keep volumes
# On an agent host:
sudo /var/ossec/bin/manage_agents -r <agent-id>
```

## 7. Notes

- Do not enroll a host without a record of who authorized it.
- The default credentials are public; rotate them before any network exposure.
- Wazuh is a long-running service, not a one-shot scan.

## Links

- Tool entry: [wazuh](../../01-catalogue/tools/host/wazuh.md)
- Profile: [host-audit](../profiles/host-audit.md)
