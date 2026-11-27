# Roadmap

The path from current state to the next release. The roadmap is a summary; the
authoritative queue is [`queue.md`](queue.md).

## Where the project stands

The catalogue, runbooks, compliance docs, operations docs, and the catalogue
validator are in place (milestones M1–M4). No tool has completed a logged local
run yet, so every entry is still `proposed`. The next release is the first
verified scanning profile.

## Milestones

| Milestone | Goal | Exit criteria | Status |
|---|---|---|---|
| `M1` | Catalogue structure | 75 tool files + summary/profiles/excluded | `[x]` |
| `M2` | Runbooks | host setup + 10 profiles + 3 complex tools | `[x]` |
| `M3` | Compliance and operations | authorization, RoE, data, licensing, schedules, feeds | `[x]` |
| `M4` | Validation | validator passes on the catalogue | `[x]` |
| `M5` | First verified runs | starter stack installed; profiles run; tools `verified` | `[ ]` |
| `M6` | Scheduling and feeds | wrapper + cron + recorded feed dates | `[ ]` |
| `M7` | CI | validator + link check + source-code profile on PRs | `[ ]` |

## Deployment gates

1. **Authorization record** — a profile cannot run without one.
2. **First verified run** — no tool is `verified` until it runs against the lab.
3. **Feed freshness** — a scheduled profile must prove a current feed.

## Open work

- Bugs: [`bugs.md`](../bugs.md) — none.
- Changes: [`changes.md`](../changes.md) — none.
- Questions: [`07-open_questions/index.md`](../../07-open_questions/index.md) —
  1 non-blocker.

## Bottom line

The documentation layer is ready. The remaining work is execution: install the
starter stack, run each profile against an authorized lab target, and promote
tools from `proposed` to `verified` with recorded versions and evidence.
