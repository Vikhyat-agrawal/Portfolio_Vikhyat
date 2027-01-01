import { defineConfig } from "@playwright/test"
import config from "./playwright.config"

export default defineConfig({
  ...config,
  use: { ...config.use, baseURL: "http://127.0.0.1:3102" },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 3102",
    url: "http://127.0.0.1:3102",
    reuseExistingServer: false,
    timeout: 120000,
  },
})
