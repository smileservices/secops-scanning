# Open Questions — Index

Every open question in `_DOCS` is tracked here, organized by the file path it
refers to. This is the single source of truth for what is unresolved; the source
docs carry the detail, this file carries the inventory and the
blocker/non-blocker tag.

**Tags:** `blocker` = must be resolved before the referenced doc/flow can be
implemented or promoted, or before a named milestone/launch can proceed.
`non-blocker` = deferred detail, config pinning, or a follow-up that does not
block the referenced surface.

**Scope:** includes Open questions sections, Deferred sections, unresolved
`[ ]` decision items, `TBD`s, and open spikes in `01-catalogue`,
`03-architecture`, and `06-compliance`. Implementation work items tracked in
`04-development/plan/queue.md` are tasks, not questions, and are excluded by
design. Template placeholders (`templates/*.md`, `_tool-template.md`) are
excluded.

**Counts:** 0 blockers · 1 non-blocker · 1 total (`2026-11-27`).

---

## `03-architecture/lab-topology.md`

- [non-blocker] **Which lab target image(s) are authorized for local runs?** —
  needed before the first local profile run. Source: *To define*.

<!--
  Group by source file. When a question is resolved, remove it from its source
  doc AND from this index in the same change, and update the counts.
  A question that is not listed here is not tracked.
-->
