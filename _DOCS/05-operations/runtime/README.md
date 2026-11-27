# runtime

How the scan host runs: environments, local development, configuration, and
secrets. This folder is the **what the environments are and why they differ**,
not the commands.

## Contents

| File | Covers |
|---|---|
| `local-dev.md` | The local scan host: services, ports, topology, quick start |
| `environments.md` | local lab vs any production scanning host |
| `secrets.md` | Where secrets come from in each environment, and who can read them |

## Rules

- Record **deliberate differences** between local and production, and why.
- Every environment-specific pin (timeout, TTL, feature flag) is documented
  here or in the relevant runbook.
- No secret values in this folder — only paths, names, and access rules.
- Tool install/run commands live in [`../../02-runbooks/`](../../02-runbooks/).

## Local dev pointer

Pinned tool stacks live under `~/secops/stacks/` on the prepared scan host; the
commands that use them live in [`../../02-runbooks/`](../../02-runbooks/). This
folder explains the environment, not the commands.
