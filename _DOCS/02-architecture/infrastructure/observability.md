# Observability

Logs, metrics, traces, and alerting for the scanner. The guiding rule: **observe
the scanner, never leak the target.**

## Logs

- Structured, metadata-only: timestamp, service, scan id, check id, method,
  host, status, duration, reason code.
- **Never** log request/response bodies, headers carrying auth, cookies, tokens,
  or full URLs with query secrets (strip or hash them).
- Scope denials are logged with a reason code; they are a first-class signal.

## Metrics (examples)

| Metric | Why |
|---|---|
| `scan_state_total{state}` | Progress and stuck scans |
| `egress_scope_denied_total{reason}` | Spike ⇒ misconfig or attack |
| `requests_per_host` vs budget | DOS guard visibility |
| `findings_created_total{severity}` | Product health |
| `observations_total` | False-positive pressure |
| `evidence_redaction_failures_total` | Safety defect signal |

## Traces

- Trace a scan across API → orchestrator → worker → egress.
- Trace attributes must not carry target credentials or response bodies.

## Alerts

- Scope-deny spike (possible attack or scope bug).
- Evidence redaction failure (safety defect).
- Scan stuck in `Running` without heartbeat.
- Authorization expiring while scans are active.

## Retention

- Logs: short, metadata-only.
- Metrics/traces: per operations policy.
- **Evidence and audit: see `06-compliance/retention-schedule.md`.**
