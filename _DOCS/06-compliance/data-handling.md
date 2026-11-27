# Data handling

What the toolbox produces, how sensitive it is, and how long it is kept.

## Data classes

| Class | Examples | Sensitivity | Handling |
|---|---|---|---|
| Credentials | Target logins, cloud keys, feed keys | highest | secret manager only; never in output |
| Raw scan output | Nmap XML, ZAP session, PCAP | high | restricted access; redact before sharing |
| Evidence | Triage-ready findings + proof | high | engagement folder; append-only |
| OSINT | Emails, hosts, subdomains | medium–high (personal data) | minimize; restrict access |
| Secrets findings | Gitleaks/TruffleHog matches | highest until triaged | isolate, rotate, then redact |
| Metadata | Tool versions, timings, counts | low | normal repo/log |

## Storage

- Raw output: `~/secops/out/<profile>/`.
- Promoted evidence: `~/secops/evidence/<engagement>/` — append-only.
- Findings: DefectDojo engagement (or Faraday workspace).
- Never store credentials in evidence, logs, or the repo.

## Redaction

- Strip cookies, authorization headers, tokens, and passwords at write time.
- PCAP and OSINT may contain personal data; restrict and minimize.
- Secret-scanner hits are quarantined before any report is generated.

## Retention

| Class | Default retention | Notes |
|---|---|---|
| Raw output | 90 days | delete after triage unless promoted |
| Evidence | per engagement agreement | append-only |
| PCAP / NSM logs | 30 days | longer only with approval |
| OSINT | 90 days | minimize personal data |
| Secrets findings | until rotation + 30 days | record the rotation, not the secret |

## Rules

- An engagement record names the retention window before the first run.
- Deletion of evidence is a recorded action, never an ad-hoc `rm`.
- Test data is synthetic; never copy production output into a fixture.
