# Architecture Decision Records

Short, numbered, immutable records of non-obvious decisions. One file per
decision: `NNNN-short-title.md`. Never rewrite an accepted ADR — supersede it
with a new one.

## Template

```markdown
# NNNN — Title

- Status: proposed | accepted | superseded by NNNN
- Date: YYYY-MM-DD

## Context
What forces are at play; why a decision is needed.

## Decision
What we chose, stated plainly.

## Consequences
What becomes easier, what becomes harder, what we must now enforce.
```

## Index

| # | Title | Status |
|---|---|---|
| 0001 | [Open source, self-hosted first](0001-oss-self-hosted-first.md) | **accepted** |
| 0002 | [Authorization and safe defaults before any scan](0002-authorization-and-safe-defaults.md) | **accepted** |
