# 03-architecture

How the SECOPS tooling is shaped: the lab topology, the composition rules, the
decisions, and the risky unknowns. This folder explains **why** the stack has
the shape it does.

## Contents

| Path | Purpose |
|---|---|
| `lab-topology.md` | Isolated scan host, target network, egress boundaries |
| `decisions/` | Numbered, immutable Architecture Decision Records (ADRs) |
| `spikes.md` | Register of open go/no-go questions and their outcomes |
| `spikes/` | Evidence files for spikes (payloads, measurements, notes) |
| `threat-model.md` | Assets, adversaries, threats, and mitigations |

## Rules

- **An accepted ADR is binding.** Never rewrite one; supersede it with a new ADR
  that references the old number.
- Every non-obvious boundary (what may talk to a target, where evidence is
  stored, which profile may run intrusive tools) belongs in an ADR.
- A spike is a time-boxed question with a written outcome: "Resolved: PASS" or
  "Resolved: FAIL" plus evidence — never an open-ended investigation.
- Threat-model entries name the asset, the adversary, the attack, and the
  mitigation or accepted residual risk.

## Agent notes

- Prefer this folder over guessing when a change touches authorization, egress,
  credential handling, evidence storage, or intrusive tooling.
- If a change needs a new invariant, write the ADR first.
