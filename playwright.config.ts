import { defineConfig, devices } from "@playwright/test";

/**
 * Browser tests (e2e/) against the built demo (`npm run build:demo`), served
 * by `vite preview`. They need no network: the component page uses the test
 * fixtures, and the element page's requests to omabrowser.org are answered
 * from the fixtures too (e2e/fixtures.ts).
 */
const PORT = 4173;
// an explicit IPv4 address: `localhost` may resolve to ::1 for the server and
// to 127.0.0.1 for a browser (or the other way round)
const HOST = "127.0.0.1";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://${HOST}:${PORT}/`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: `npx vite preview --host ${HOST} --port ${PORT} --strictPort`,
    url: `http://${HOST}:${PORT}/`,
    reuseExistingServer: !process.env.CI,
  },
});
