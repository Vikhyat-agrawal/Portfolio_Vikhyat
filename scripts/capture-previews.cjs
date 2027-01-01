// Capture public application interfaces for the portfolio. Requires local Chrome.
const { chromium } = require("@playwright/test");
const { existsSync, mkdirSync } = require("node:fs");
const path = require("node:path");
const candidates = [
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const executablePath = candidates.find(existsSync);
const targets = [
  ["tasknotes", "https://task-notes-rose.vercel.app/"],
  ["ai-research-assistant", "https://ai-research-assistant-tau.vercel.app/dashboard"],
  ["pulsedesk", "https://productivity-dashboard-lemon-xi.vercel.app/"],
];
(async () => {
  mkdirSync(path.join("public", "images"), { recursive: true });
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    for (const [name, url] of targets) {
      if (process.argv[2] && process.argv[2] !== name) continue;
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      try {
        const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
        if (!response || !response.ok()) throw new Error("HTTP " + response?.status());
        if (name === "tasknotes") {
          await page.getByText("Opening your notebook").waitFor({ state: "hidden", timeout: 30000 });
        }
        await page.waitForTimeout(2500);
        await page.screenshot({ path: "public/images/" + name + ".jpg", type: "jpeg", quality: 85 });
        process.stdout.write(name + " " + response.status() + " " + await page.title() + "\n");
      } catch (error) {
        process.stderr.write(name + ": " + error.message + "\n");
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
})().catch((error) => { process.stderr.write(error.message + "\n"); process.exitCode = 1; });
