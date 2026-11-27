# 02-architecture

How `SECOPS` is built: the scan pipeline boundaries, the egress chokepoint, the
data model, protocol flows, decisions, and the risky unknowns. This folder
explains **why** the system has the shape it does.

## Contents

| Path | Purpose |
|---|---|
| `services/` | One document per deployable service/component and its boundary |
| `infrastructure/` | Database, queue, object storage, secret manager, networking, observability |
| `decisions/` | Numbered, immutable Architecture Decision Records (ADRs) |
| `spikes.md` | Register of open go/no-go questions and their outcomes |
| `spikes/` | Evidence files for spikes (payloads, measurements, notes) |
| `threat-model.md` | Assets, adversaries, threats, and mitigations |

## The shape in one picture

```text
Console/CI ──> API ──> Orchestrator ──> Worker ──> Egress Proxy ──> Target
                          │                │             │
                          └────── DB ──────┴── Findings   └─ Scope Engine
                                 Queue
```

The **Egress Proxy** is the security-critical chokepoint: it is the only
component that opens connections to a target, and it evaluates scope for every
request (ADR-0002). Workers never hold target credentials directly.

## Rules

- **An accepted ADR is binding.** Never rewrite one; supersede it with a new ADR
  that references the old number.
- Every non-obvious boundary (who owns which data, which service may call which
  API, who may open a socket to a target) belongs in an ADR or a service doc,
  not only in code.
- A spike is a time-boxed question with a written outcome. "Resolved: PASS" or
  "Resolved: FAIL" plus evidence — never an open-ended investigation.
- Threat-model entries name the asset, the adversary, the attack, and the
  mitigation or accepted residual risk.

## Agent notes

- Prefer this folder over guessing when a change touches egress, scope,
  authorization, credentials, evidence, or tenant boundaries.
- If a change needs a new invariant, write the ADR first.
