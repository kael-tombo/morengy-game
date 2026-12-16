import { defineConfig } from "@playwright/test";

const closed = 3200;
const open = 3201;
const server = (port: number, env: Record<string, string>) => ({
  command: `npx next start -p ${port}`,
  url: `http://localhost:${port}/robots.txt`,
  env,
  reuseExistingServer: !process.env.CI,
});

/** Run `npm run build` first. One server has no form store, the other a throwaway local one. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  reporter: "list",
  use: { baseURL: `http://localhost:${closed}` },
  webServer: [
    server(closed, { FORM_STORE: "" }),
    server(open, { FORM_STORE: "file", FORM_FILE_DIR: "test-results/forms" }),
  ],
});
