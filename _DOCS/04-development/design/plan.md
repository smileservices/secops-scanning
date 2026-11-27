# Design workflow

Visual work is captured in the design docs: the doc is the visual
specification, and any future console reproduces it. The current project is
docs-and-scripts first, so there is no active design work.

## Order of work (design-related changes)

1. **Brief** — capture the requested change and the surface it affects.
2. **Design** — update the design docs and the matching `_DOCS` doc.
3. **Review** — owner reviews the design; the doc wins on behaviour.
4. **Implement** — only then port to the production frontend.
5. **Verify** — design and production must agree; note any intentional drift.

## Rules

- `_DOCS` is the source of truth for behaviour and visual composition.
- Tokens first: change the token/rule, not individual screens.
- When a screen doc changes, update the matching design doc in the same change.
- A hard-to-reverse decision goes in `_DOCS/03-architecture/decisions/`.

## Open design questions

- None.
