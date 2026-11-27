# Rules of engagement

How a run is allowed to behave, independent of which tool it uses.

## Default posture

- **Read-only by default.** A profile starts with discovery and safe checks.
- **Non-destructive.** No payload may delete data, change passwords, or degrade
  availability.
- **Rate-limited.** Respect the target's capacity and any agreed window.
- **Authorized scope only.** The record in `authorization-records.md` is the
  allow-list.

## Intrusive tools

The `validation` profile is intrusive and requires all of:

1. A separate written authorization naming the exact target and window.
2. An isolated lab target by default.
3. A rollback/cleanup plan agreed before the run.
4. A human watching the run, not just a cron job.

Intrusive tools must never appear in `network-baseline`, `web-app`,
`cloud-posture`, or any other default profile.

## Stop conditions

Stop immediately and record the event when:

- the scan reaches a host, port, or path outside the record;
- the target returns errors or latency consistent with degradation;
- a credential is exposed in output;
- the window expires mid-run;
- the owner revokes authorization.

## Data

- Treat credentials, session tokens, PCAP, OSINT, and raw findings as sensitive.
- Redact before sharing; see `data-handling.md`.
- Never send scan output to a third-party service without explicit approval.

## Reporting

- Findings go to DefectDojo or the engagement's evidence folder.
- A confirmed secret or credential exposure is an incident, not just a finding.
