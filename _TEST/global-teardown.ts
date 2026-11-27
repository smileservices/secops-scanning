/**
 * Best-effort cleanup of data the run created. Never fail the suite here.
 *
 * When the scanner API exists, delete only the shapes the helpers produce
 * (e.g. targets matching E2E_TARGET_RE from playwright.config.ts) so hand-made
 * targets on the same instance are left alone. Respect E2E_KEEP_STATE=1 to skip
 * cleanup while inspecting state.
 */
export default async function globalTeardown(): Promise<void> {
  if (process.env.E2E_KEEP_STATE === '1') return;

  try {
    // Example (once the API exists):
    // const api = await playwrightRequest.newContext();
    // const res = await api.get(`${URLS.api}/admin/e2e-targets`);
    // ... delete targets matching E2E_TARGET_RE ...
    // await api.dispose();
  } catch {
    // teardown is best-effort
  }
}
