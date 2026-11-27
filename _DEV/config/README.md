# `_DEV/config`

Product-shaped configuration for local dependencies (database, auth, queue,
storage, etc.). Create one subdirectory per component:

```text
config/
├── <component>/
│   ├── <component>.yml
│   └── *.jsonnet / *.json / *.hcl
```

## Rules

- These configs are committed (they are not secrets).
- Secrets are referenced by environment/secret path, never inlined.
- Every deliberate difference from production is documented in
  [`../../_DOCS/03-runtime/`](../../_DOCS/03-runtime/).
