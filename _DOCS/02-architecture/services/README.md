# services

One document per deployable service or component. Each document states its
**ownership boundary**: what it owns, what it explicitly does not own, and how
other services interact with it.

## Services

| Service | Doc | Owns |
|---|---|---|
| API / console backend | [api.md](api.md) | AuthN/Z, targets, scope, authorizations, audit |
| Scan orchestrator | [orchestrator.md](orchestrator.md) | Preflight, scan state machine, scheduling |
| Scan worker | [worker.md](worker.md) | Crawl execution, checks, verification |
| Egress proxy | [egress-proxy.md](egress-proxy.md) | The only path to a target; scope decision |
| Findings service | [findings.md](findings.md) | Findings, observations, evidence, triage |

## Template

```markdown
# <service name>

## Responsibility
What this service is responsible for, in one paragraph.

## Owns
- <data / behaviour this service is the source of truth for>

## Does NOT own
- <things other services own; link to them>

## Interfaces
| Interface | Direction | Contract |
|---|---|---|
| <HTTP/gRPC/queue/CLI> | inbound/outbound | <doc or OpenAPI link> |

## Data
| Store | Data | Notes |
|---|---|---|
| <db/table> | <what> | <retention, encryption, PII> |

## Failure and scaling notes
- <what happens when dependencies fail; how the service scales>

## Open questions
- [ ] <Unresolved decision.>
```

## Rules

- A service doc must be enough for an agent to decide whether a change belongs
  here.
- **Only the egress proxy may open a connection to a target.** A cross-service
  call that bypasses that is a security violation, not a style issue.
- Keep the service list here in sync with the deployment topology.
