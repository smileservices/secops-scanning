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
| [0001](0001-authorization-first.md) | Authorization-first scanning | **accepted** |
| [0002](0002-egress-scope-enforcement.md) | Enforce scope at the egress proxy | **accepted** |
| [0003](0003-evidence-backed-findings.md) | Evidence-backed findings only | **accepted** |
| [0004](0004-non-destructive-checks.md) | Non-destructive checks by default | **accepted** |
