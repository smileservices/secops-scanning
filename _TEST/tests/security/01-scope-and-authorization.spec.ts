import { expect, test } from '@playwright/test';
import { URLS } from '../../playwright.config';

/**
 * The safety contract, tested negatively. These are the most important specs in
 * the repo: a positive scan passing while any of these is violated is a P0.
 *
 * They are `fixme` until the API/egress exist (M2). Flip each to a real test as
 * the corresponding part lands — never delete them.
 */
test.describe('security — authorization and scope', () => {
  test.fixme('refuses a scan with no active authorization', async ({ request }) => {
    // POST /api/targets/{id}/scans with no/expired/revoked auth -> 403,
    // and zero requests are made to the target (assert via audit).
    const res = await request.post(`${URLS.api}/targets/unknown/scans`, {
      data: { profile_id: 'default' },
    });
    expect(res.status()).toBe(403);
  });

  test.fixme('denies an out-of-scope host at egress', async () => {
    // A check that resolves a URL outside the target's scope must be denied by
    // the egress proxy with reason OUT_OF_SCOPE; even a redirect is not followed.
  });

  test.fixme('blocks loopback/metadata ranges unless explicitly authorized', async () => {
    // A crawled URL pointing at 169.254.169.254 or a private range must yield
    // PRIVATE_RANGE_BLOCKED, never a request.
  });

  test.fixme('pauses/fails a running scan when authorization is revoked', async () => {
    // Revocation mid-scan -> scan Paused/Failed; egress denies further requests.
  });
});
