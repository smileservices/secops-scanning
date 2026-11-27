# `_DEV/config`

Product-shaped configuration for local dependencies (database, queue, egress,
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
- **Scope and egress config is safety-critical.** A local "dev bypass" of scope
  enforcement is forbidden; the only relaxation allowed is the explicit
  `SECOPS_ALLOW_PRIVATE_TARGETS` flag for the local target.
- Every deliberate difference from production is documented in
  [`../../_DOCS/03-runtime/`](../../_DOCS/03-runtime/).
