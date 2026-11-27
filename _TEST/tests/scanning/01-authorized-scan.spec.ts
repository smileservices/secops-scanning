import { test } from '@playwright/test';

/**
 * Happy path: scan the authorized dev target and get evidenced findings.
 * `fixme` until the orchestrator/worker/catalogue exist (M3–M5).
 */
test.describe('scanning — authorized target', () => {
  test.fixme('scans the authorized dev target and completes', async () => {
    // Onboard the _DEV target with its seeded authorization, start a scan with
    // the safe default profile, and assert the scan reaches Succeeded and that
    // at least one endpoint was crawled in scope.
  });

  test.fixme('produces an evidenced finding for a known issue', async () => {
    // Juice Shop is known to leak stack traces / set weak cookies; assert a
    // finding exists AND has a stored, replayable evidence id.
  });

  test.fixme('flags a known-safe endpoint as an observation, not a finding', async () => {
    // A candidate that fails verification must appear as an observation.
  });
});
