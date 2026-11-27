# 03-runtime

How the scanner runs: environments, local development, configuration, and
secrets. If `_DEV/` is the **how to run it locally**, this folder is the **what
the environments are and why they differ**.

## Contents

| File | Covers |
|---|---|
| `local-dev.md` | The `_DEV/` stack: services, ports, topology, quick start |
| `environments.md` | local / staging / production differences and access |
| `secrets.md` | Where secrets and target credentials come from, and who can read them |
| `serving-headers.md` | CSP, HSTS, cookies, CORS — the console's browser contract |

## Rules

- Record **deliberate differences** between local and production, and why.
- Every environment-specific pin (rate budget, timeout, retention) is documented
  here or in the relevant service doc.
- No secret values in this folder — only paths, names, and access rules.
- **Dev must remain unable to scan the internet by default.** The only authorized
  local target is the `_DEV` Juice Shop instance.

## Local dev pointer

The runnable stack lives in [`../../_DEV/`](../../_DEV/). Its README is the
canonical quick start; this folder explains the environment, not the commands.
