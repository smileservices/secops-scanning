# Authorization records

Every target needs a record before any tool touches it. A record is the
permission, the scope, and the time window in one place.

## Register

| ID | Target | Scope | Window | Owner / attestation | Profiles | Evidence | Status |
|---|---|---|---|---|---|---|---|
| `AUTH-0001` | `<example.internal>` | `10.0.0.0/24`, tcp/80,443 | `<start>–<end>` | `<name>, written email` | network-baseline | `evidence/AUTH-0001/` | active |

## What a record must contain

- **Target** — host, domain, CIDR, or image, named exactly.
- **Scope** — schemes, hosts, ports, paths, and HTTP methods that may be touched.
  Out of scope means *never requested*.
- **Window** — start and end. Expired means stop.
- **Owner and attestation** — who granted permission and in what artifact
  (email, ticket, signed form).
- **Profiles** — which profiles are allowed. Intrusive profiles need a separate
  line.
- **Evidence** — where the run's output lives.
- **Status** — `active`, `expired`, `revoked`.

## Rules

- **No record, no scan.** The runbook must name the record ID.
- A scope change is a new record or an explicit amendment with a date; never a
  silent edit.
- An expired or revoked record stops all runs, including scheduled ones.
- Keep the attestation artifact with the record; a link is not proof.
- Intrusive authorization names the exact target and window; "the lab" is not a
  scope.
