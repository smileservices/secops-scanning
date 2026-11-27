# Networking

Hosts, DNS, TLS, and the network boundaries that make scope enforcement and SSRF
defense real.

## Topology

| Local | Deployed | Serves |
|---|---|---|
| `http://localhost:4000` | `https://secops.example` | console + API (one origin) |
| `http://localhost:3000` | — (dev only) | authorized vulnerable target (Juice Shop) |

## Egress

- The **egress proxy** is the only egress path to targets; firewall rules should
  enforce this at the network layer too (defense in depth).
- Block by default: loopback, link-local (`169.254.0.0/16`), cloud metadata
  endpoints, and RFC1918 ranges — unless a target is explicitly authorized for a
  specific address.
- DNS is resolved at the proxy and the IP is pinned for the connection
  (anti-rebinding).
- Redirects are re-evaluated per hop; out-of-scope redirects are not followed.

## Ingress

- Public ingress terminates TLS at the proxy; only the console/API are exposed.
- The API is same-origin with the console; no wildcard CORS.
- Admin/CI endpoints require scoped tokens, never browser sessions.

## Trust boundary recap

```text
Internet ──TLS──> proxy ──> API ──> services
                                   │
                          worker ──> egress ──> authorized target only
                                        └──X──> internal/metadata (blocked)
```

## Open questions

- [ ] Split egress into its own network segment/subnet? — OQ-3.
