# runtime

How the scan host runs: environments, local development, configuration, and
secrets. If `_DEV/` is the **how to run it locally**, this folder is the **what
the environments are and why they differ**.

## Contents

| File | Covers |
|---|---|
| `local-dev.md` | The `_DEV/` stack: services, ports, topology, quick start |
| `environments.md` | local lab vs any production scanning host |
| `secrets.md` | Where secrets come from in each environment, and who can read them |

## Rules

- Record **deliberate differences** between local and production, and why.
- Every environment-specific pin (timeout, TTL, feature flag) is documented
  here or in the relevant runbook.
- No secret values in this folder — only paths, names, and access rules.
- Tool install/run commands live in [`../../02-runbooks/`](../../02-runbooks/).

## Local dev pointer

The runnable stack lives in [`../../../_DEV/`](../../../_DEV/). Its README is
the canonical quick start; this folder explains the environment, not the
commands.
