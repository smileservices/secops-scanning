import { test } from '@playwright/test';

/**
 * Findings integrity. `fixme` until the findings/evidence service exists (M5).
 */
test.describe('findings — evidence integrity', () => {
  test.fixme('a finding cannot exist without stored evidence', async () => {
    // Attempting to surface a candidate as a finding with no evidence must be
    // rejected; it is stored as an observation instead.
  });

  test.fixme('evidence is redacted and never returns credentials', async () => {
    // Store an evidence pair containing a cookie/token; assert the returned
    // evidence has it redacted and the raw value is absent everywhere.
  });

  test.fixme('findings and audit are append-only', async () => {
    // Triaging a finding adds a record; it never mutates or deletes the original.
  });
});
