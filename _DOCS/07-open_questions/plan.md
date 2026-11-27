# Open Questions — Resolution Plan

How the project addresses the open questions tracked in [`index.md`](index.md).

Process: pick a workstream → resolve the questions in the **source docs**
(decision, `[x]` flip, changelog, version bump per `../AGENTS.md`) → sync
`index.md` in the same change → commit. A question is resolved when its source
doc no longer lists it **and** the index no longer lists it.

Priorities: **blockers first**, then non-blockers grouped by milestone.

## Workstream 1 — Lab target

- **Which lab target image(s) are authorized for local runs?** — decide the
  isolated image(s) and record the authorized scope in
  `../06-compliance/authorization-records.md` before M5. Owner: project owner.
  Status: open (non-blocker).

## Definition of done

- Every `[ ]`/deferred/TBD item in the index is either resolved (source doc +
  index updated) or explicitly carried into `04-development/plan/queue.md` as a
  milestone item.
- The index's blocker count is zero, or every remaining blocker is a legal/ops
  action tracked outside the docs.
- No source doc and index disagreement: any doc change touching an open question
  updates both in one commit.
