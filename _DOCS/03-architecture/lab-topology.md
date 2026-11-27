# Lab topology

How the scan host, target network, and egress boundaries are arranged.

## Status

Draft — fill this when the first profile is run against the lab target.

## To define

- **Scan host** — OS, unprivileged user, Docker/Compose version, storage layout.
- **Target network** — the isolated lab range; which targets are explicitly
  authorized for local scanning.
- **Egress** — what the host may reach; blocked private ranges and metadata
  endpoints; DNS behaviour.
- **Evidence sink** — where findings and raw output are stored, and their
  retention.
- **Intrusive tools** — whether `tools/validation/` may run here, and under
  which authorization.

## Open questions

- [ ] Which lab target image(s) are authorized for local runs?

Mirror this question in
[`../07-open_questions/index.md`](../07-open_questions/index.md).
