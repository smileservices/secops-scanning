# Local development

The local scan host is prepared by [`../../02-runbooks/host-setup.md`](../../02-runbooks/host-setup.md).
The repository's `_DEV/` directory is the compose scaffold; the actual tool
stacks live under `~/secops/stacks/` and are pinned per runbook.

## Baseline

| Component | Value |
|---|---|
| OS | Debian 12+ / Ubuntu 24.04+ |
| User | `secops`, sudo, member of `docker` |
| Workspace | `~/secops/{stacks,out,evidence,tools,wordlists}` |
| Runtime | Docker Engine + Compose plugin, Python 3.11, Go, Node |
| Lab target | an isolated, explicitly authorized target only |

## Topology

| Local path | Purpose |
|---|---|
| `~/secops/stacks/` | pinned compose files per tool |
| `~/secops/out/` | raw scanner output, 90-day retention |
| `~/secops/evidence/` | promoted, append-only evidence |
| `~/secops/tools/` | pinned binaries |
| `~/secops/wordlists/` | content-discovery wordlists |

## Deliberate differences from a shared host

- The host is disposable; evidence is the only thing worth keeping.
- Plain HTTP on `127.0.0.1` instead of a domain.
- Verbose logging is acceptable locally; not in shared evidence.
- Lab targets are synthetic and isolated.

## Startup

```sh
sudo -iu secops
cd ~/secops
# Then follow the profile runbook under _DOCS/02-runbooks/profiles/.
```
