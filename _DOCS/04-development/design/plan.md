# Design workflow

Visual work is driven by `_DESIGN` first: the rendering is the visual
specification, and any future console reproduces it. The current project is
docs-and-scripts first, so there is no active design work.

## Order of work (design-related changes)

1. **Brief** — capture the requested change and the surface it affects.
2. **Design** — update `_DESIGN` (playground + screen catalogue) and the matching
   `_DOCS` doc.
3. **Review** — owner reviews the rendering; the doc wins on behaviour.
4. **Implement** — only then port to the production frontend.
5. **Verify** — design and production must agree; note any intentional drift.

## Rules

- `_DOCS` is the source of truth for behaviour; `_DESIGN` is the source of truth
  for visual composition.
- Tokens first: change the token/rule, not individual screens.
- When a screen doc changes, update its `_DESIGN` template in the same change.
- A hard-to-reverse decision goes in `_DESIGN/decisions.md`.

## Open design questions

- None.
