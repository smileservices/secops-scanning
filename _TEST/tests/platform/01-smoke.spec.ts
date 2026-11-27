import { expect, test } from '@playwright/test';
import { URLS } from '../../playwright.config';

/**
 * Smoke: the first-party origin answers, and the authorized dev target answers.
 * Replace/extend the first with real console journeys as they land.
 */
test.describe('platform — smoke', () => {
  test('scanner origin is reachable', async ({ request }) => {
    const res = await request.get(`${URLS.origin}/`);
    expect(res.status()).toBe(200);
  });

  test('authorized dev target is reachable', async ({ request }) => {
    const res = await request.get(`${URLS.target}/`);
    expect(res.status()).toBe(200);
  });
});
