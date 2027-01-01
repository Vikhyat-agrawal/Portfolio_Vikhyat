// Audit the production build locally. Run pnpm build first.
const { spawn } = require("node:child_process");
const { existsSync, mkdirSync, readFileSync } = require("node:fs");
const path = require("node:path");
const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find(value => value && existsSync(value));
const next = require.resolve("next/dist/bin/next");
const lighthouse = path.join(path.dirname(require.resolve("lighthouse")), "..", "cli", "index.js");
const server = spawn(process.execPath, [next, "start", "--hostname", "127.0.0.1", "--port", "3101"], { stdio: "inherit" });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function run() {
  try {
    let ready = false;
    for (let attempt = 0; attempt < 60; attempt++) {
      try { if ((await fetch("http://127.0.0.1:3101")).ok) { ready = true; break; } } catch {}
      await sleep(1000);
    }
    if (!ready) throw new Error("Production server did not start. Run pnpm build first.");
    mkdirSync("test-results/lighthouse", { recursive: true });
    const args = [lighthouse, "http://127.0.0.1:3101/", "--output=json",
      "--output-path=test-results/lighthouse/home.json", "--chrome-flags=--headless --no-sandbox",
      "--no-enable-error-reporting", "--quiet"];
    const code = await new Promise(resolve => {
      const audit = spawn(process.execPath, args, { stdio: "inherit", env: { ...process.env, ...(chrome ? { CHROME_PATH: chrome } : {}) } });
      audit.on("exit", resolve);
    });
    if (code !== 0) throw new Error("Lighthouse exited with code " + code);
    const report = JSON.parse(readFileSync("test-results/lighthouse/home.json", "utf8"));
    for (const [name, category] of Object.entries(report.categories)) {
      console.log(name + ": " + Math.round(category.score * 100));
    }
  } finally { server.kill(); }
}
run().catch(error => { console.error(error.message); process.exitCode = 1; });
