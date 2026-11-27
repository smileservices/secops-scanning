# `_DEV` — local development environment

Runs the dependencies `SECOPS` needs, reproduces the deployed URL topology
locally, and — crucially for a scanner — provides an **explicitly authorized,
deliberately vulnerable target** to scan.

This is **not** a throwaway harness: the configs here are product-shaped and the
`CLAUDE.md` invariants apply. The dev target is the *only* host the scanner may
contact locally.

## Quick start

```sh
cp .env.example .env          # local-only; gitignored
make up                       # dependencies + proxy
make target                   # authorized vulnerable target (Juice Shop)
make logs                     # follow logs
make down                     # stop (keeps volumes)
make reset                    # stop and destroy volumes
```

Then run the scanner services against the ports below (or add them to
`docker-compose.yml` and use `make up-full`).

## Topology

| Local | Deployed | Serves |
|---|---|---|
| `http://localhost:4000` | `https://secops.example` | console + API (one origin) |
| `http://localhost:3000` | — (dev only) | authorized vulnerable target (OWASP Juice Shop) |
| `http://localhost:5432` | managed DB | Postgres |
| `http://localhost:6379` | managed Redis | queue / rate-limit state |

Admin/internal ports are bound to `127.0.0.1` only and are backend-only by rule.

## Services

| Service | Port | Notes |
|---|---|---|
| proxy (Caddy) | 4000 | single origin; routes `/api/*` and static assets |
| target (Juice Shop) | 3000 | dev only; explicitly authorized for local scans |
| postgres | 5432 | control plane; one role per service |
| redis | 6379 | queue, dedupe, rate-limit counters |

Add your scanner services here as you wire them.

## The authorized target

`make target` starts OWASP Juice Shop on `127.0.0.1:3000`. In this environment it
is **authorized for scanning**; once the API exists (M2), `make seed` will
register the matching local authorization record. `SECOPS_ALLOW_PRIVATE_TARGETS=1`
exists only here so the egress proxy permits `127.0.0.1`; it must never be set in
staging or production.

**Do not point the scanner at anything else.** Scanning a system you do not own
or lack written permission to test is unlawful.

## Invariants this environment enforces

- Secrets come from `.env` locally; never committed.
- Scope enforcement is **on** even in dev — there is no scope bypass.
- Private-range egress is allowed only for the dev target, by flag.
- Admin APIs are not reachable from the browser.
- Test/dev secrets and target credentials are distinct from production.
- Fixtures are synthetic or live in the intentionally vulnerable target.

## Deliberately different from production

- `localhost` instead of the real domain (TLS, cookie scope, HSTS).
- A local vulnerable target instead of customer targets.
- Dev services may run with verbose errors and relaxed retries.
- Data is throwaway; `make reset` destroys it.
