# Design workflow

Visual work is driven by `_DESIGN` first: the rendering is the visual
specification, and production frontend work reproduces it. This file records
how design changes move through the project.

## Order of work (design-related changes)

1. **Brief** — capture the requested change and the screen/flow it affects
   (dashboard, target + authorization, scan detail, finding detail).
2. **Design** — update `_DESIGN` (playground + screen catalogue) and the matching
   `_DOCS` screen/flow doc.
3. **Review** — owner reviews the rendering; the doc wins on behaviour.
4. **Implement** — only then port to the production console.
5. **Verify** — design and production must agree; note any intentional drift.

## Rules

- `_DOCS` is the source of truth for behaviour; `_DESIGN` is the source of truth
  for visual composition.
- Tokens first: change the token/rule, not individual screens.
- When a screen doc changes, update its `_DESIGN` template in the same change.
- **Safety copy is pinned.** Strings in a screen doc marked `Pinned: yes`
  (scope warnings, attestation, evidence-redaction notice) must not change
  without a spec change.
- A design decision that will be hard to reverse goes in
  [`../../../_DESIGN/decisions.md`](../../../_DESIGN/decisions.md).

## Open design questions

- [ ] How to communicate "paused — authorization expired" without implying the
  scan is unsafe to the target (it isn't sending requests).
