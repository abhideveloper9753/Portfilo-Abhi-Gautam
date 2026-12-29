import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/portfolio.spec.ts",
  use: { baseURL: "http://localhost:3220" },
  webServer: process.env.TEST_SERVER ? undefined : {
    command: "node node_modules/next/dist/bin/next start -p 3220",
    url: "http://localhost:3220",
    timeout: 120000,
  },
});



