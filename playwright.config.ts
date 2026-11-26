import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: "http://localhost:3000",
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  webServer: {
    command: "EXPOSE_TESTING_API=1 npx next build && npx next start -p 3000",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 240_000,
  },
});
