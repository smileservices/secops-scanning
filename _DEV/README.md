# `_DEV` — local development environment

Runs the dependencies `<PROJECT_NAME>` needs and reproduces the deployed URL
topology locally, so cookie scope, same-origin API calls, and CORS behave here
the same way they do in production.

This is **not** a throwaway harness: the configs here are product-shaped and the
`CLAUDE.md` invariants apply.

## Quick start

```sh
cp .env.example .env          # local-only; gitignored
make up                       # start dependencies + proxy
make logs                     # follow logs
make down                     # stop (keeps volumes)
make reset                    # stop and destroy volumes
```

Then run your app services against the ports below (or add them to
`docker-compose.yml` and use `make up-full`).

## Topology

| Local | Deployed | Serves |
|---|---|---|
| `http://localhost:4000` | `https://<DOMAIN>` | the first-party origin (app + API + proxy) |
| `http://localhost:4001` | `https://<www-domain>` | static site, if used |
| `http://localhost:5432` | managed DB | Postgres |
| `http://localhost:6379` | managed Redis | cache / queue-lite |

Admin/internal ports are bound to `127.0.0.1` only and are backend-only by rule.

## Services

| Service | Port | Notes |
|---|---|---|
| proxy (Caddy) | 4000 | single origin; routes `/api/*` and static assets |
| postgres | 5432 | one DB per bounded context, one role each |
| redis | 6379 | rate limits, dedupe, short-TTL cache |

Add your application services here as you wire them.

## Invariants this environment enforces

- Secrets come from `.env` locally; never committed.
- Admin APIs are not reachable from the browser.
- Test/dev secrets are distinct from production.
- Fixtures are synthetic.

## Deliberately different from production

- `localhost` instead of the real domain (TLS, cookie scope, HSTS).
- Dev services may run with verbose errors and relaxed retries.
- Data is throwaway; `make reset` destroys it.
