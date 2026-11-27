# Local development

The runnable stack lives in [`../../_DEV/`](../../_DEV/); its README is the
canonical quick start. This file records the topology and the deliberate
local-vs-production differences so they are not rediscovered each time.

## Topology

| Local | Deployed | Serves |
|---|---|---|
| `http://localhost:4000` | `https://secops.example` | console + API (one origin) |
| `http://localhost:3000` | — | authorized vulnerable target (OWASP Juice Shop, dev only) |
| `127.0.0.1:5432` | managed DB | Postgres |
| `127.0.0.1:6379` | managed Redis | queue / rate-limit state |

The dev target is **explicitly authorized for local scanning**. It is the only
thing you may point the scanner at in this environment.

## Ports

| Service | Port | Notes |
|---|---|---|
| proxy (Caddy) | 4000 | the only origin the browser talks to |
| target (Juice Shop) | 3000 | dev only; bound to `127.0.0.1` |
| postgres | 5432 | bound to `127.0.0.1` |
| redis | 6379 | bound to `127.0.0.1` |

## Deliberate differences from production

- Plain HTTP and `localhost` instead of the real domain.
- The vulnerable target is local; production scans real, authorized targets.
- Private-range targets are permitted **only** for the dev target via
  `SECOPS_ALLOW_PRIVATE_TARGETS=1`; this is never set outside local.
- Throwaway data; `make reset` destroys volumes.
- Distinct dev-only secrets, never reused in production.

## Startup

See [`_DEV/README.md`](../../_DEV/README.md). The short version:

```sh
cd _DEV && cp .env.example .env && make up && make target
```

## Open questions

- [ ] Whether the local target runs as a container on the same compose network
  as the scanner, or on an isolated network to exercise the egress boundary —
  OQ-3.
