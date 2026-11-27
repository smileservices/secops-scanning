# infrastructure

Documents for the supporting systems: database, queue, object storage (evidence),
secret manager, networking, and observability.

## Suggested files

| File | Covers |
|---|---|
| `database.md` | Engine, schemas, roles, migrations, backups, tenant isolation |
| `object-storage.md` | Evidence buckets, encryption, access model, lifecycle |
| `secrets.md` | Secret manager, target-credential paths, rotation, who can read what |
| `networking.md` | Hosts, DNS, TLS, proxies, network boundaries, egress |
| `observability.md` | Logs (metadata only), metrics, traces, alerting, retention |

## Rules

- State the **isolation model** explicitly: which environment gets which
  resource, and which credentials can reach it.
- Any new store holding **target data, credentials, or evidence** needs an entry
  in [`../../06-compliance/`](../../06-compliance/) in the same change.
- Record the decision that selected the technology as an ADR; this folder holds
  the operational detail.
- **Evidence storage is the most sensitive store.** Treat its access model as a
  security boundary, not a config detail.
