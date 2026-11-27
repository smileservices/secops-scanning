# Scan worker

## Responsibility

Execute the scan: crawl the in-scope surface, run checks within the rate budget,
and verify candidates. It asks the egress proxy for every request and never
opens a socket to a target itself.

## Owns

- Crawl execution and the per-scan endpoint inventory.
- Check execution within budget/concurrency caps.
- Candidate verification and evidence capture (redacted).

## Does NOT own

- Scope decisions (→ [egress-proxy.md](egress-proxy.md)); the worker is not
  trusted to enforce scope.
- Scan state (→ [orchestrator.md](orchestrator.md)).
- Finding lifecycle (→ [findings.md](findings.md)).

## Interfaces

| Interface | Direction | Contract |
|---|---|---|
| Job consume | inbound | `{scan_id}` from queue |
| HTTP to target | outbound | **Only** via egress proxy |
| Progress/checkpoints | outbound | To orchestrator |
| Findings/observations/evidence | outbound | To findings service |

## Data

| Store | Data | Notes |
|---|---|---|
| In-memory/queue | crawl frontier, check state | checkpointed for resume |
| Object store (via findings) | evidence blobs | redacted before leaving worker |

## Failure and scaling notes

- Idempotent per check; safe to retry after crash from checkpoint.
- Scales horizontally; each worker handles one scan at a time by default.
- Sandboxed: checks run with a capability allow-list; a check cannot import a raw
  network client.

## Open questions

- [ ] Sandbox technology (process vs. container per check) — OQ-12, blocker.
