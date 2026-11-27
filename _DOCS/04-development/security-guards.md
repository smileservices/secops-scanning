# Security guards — living contract

These are enforceable rules, not aspirations. Code review can and should point
here. A PR violating a guard does not merge; changing a guard requires an ADR.

## Logging

- G1. **Never log sensitive values** — credentials, tokens, personal data,
  secrets, or derived identifiers. Names/IDs only.
- G2. Exception and error handlers scrub payloads before logging.
- G3. Queue messages and job bodies are treated as sensitive; log the topic and
  size, never the payload.
- G4. A dev-only exception that surfaces secrets/codes must be tied to a dev
  flag and must never run where logs are shipped or real data exists.

## Secrets

- G5. Secrets come from the secret manager at runtime, never from code or git.
  `.env` is local-only and gitignored.
- G6. Test/staging use distinct throwaway secrets; production secrets are
  isolated and access-controlled.

## Data handling

- G7. No personal data in analytics events, metrics labels, or queue headers.
- G8. A sensitive table/exposure is accessed only through its owning domain
  package; no ad-hoc joins from other modules.
- G9. Test fixtures and dumps contain synthetic data only.
- G10. Any new column storing personal data is listed in the data inventory
  (`_DOCS/06-compliance/`) in the same change.
- G11. Append-only tables stay append-only; corrections are new rows/events.
- G12. Expose only the minimum fields a surface needs; never return internal IDs
  where a public/opaque ID exists.

## Boundaries

- G13. Admin/internal APIs are backend-only, never reachable from a browser and
  never public.
- G14. Every redirect/target a client follows is validated by the server; the
  client never constructs privileged targets.
- G15. One component owns a derivation; no other component re-implements it.
- G16. Authentication and authorization decisions are made server-side; UI
  checks are convenience only.
