# scripts

Automation for the catalogue and runbooks. Scripts are indexed in
[`../_DOCS/04-development/scripts.md`](../_DOCS/04-development/scripts.md);
the index is the source of truth for what runs.

## Checks

```sh
python3 scripts/validate_catalogue.py
```

Validates tool frontmatter, `id`/filename parity, runbook paths, statuses, and
catalogue rows. Run it before declaring a catalogue change done.
