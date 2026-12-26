import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./scripts/screenshots",
  timeout: 30_000,
  webServer: {
    command:
      "npm run build:css && vitepress build demo && vitepress preview demo --port 5174",
    url: "http://localhost:5174",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000
  },
  use: {
    baseURL: "http://localhost:5174",
    colorScheme: "light" // default; each test overrides explicitly anyway
  }
});