// Exercise the contact route against a local SMTP sink. No external email is sent.
// Run pnpm build before this script.
const assert = require("node:assert/strict");
const net = require("node:net");
const { spawn } = require("node:child_process");
const { chromium } = require("@playwright/test");
const { existsSync } = require("node:fs");

const messages = [];
let rejectMail = false;
const smtp = net.createServer(socket => {
  socket.setEncoding("utf8");
  socket.on("error", () => {});
  socket.write("220 localhost test SMTP\r\n");
  let buffer = "", dataMode = false, lines = [], envelope = [];
  socket.on("data", chunk => {
    buffer += chunk;
    let end;
    while ((end = buffer.indexOf("\r\n")) !== -1) {
      const line = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      if (dataMode) {
        if (line === ".") {
          messages.push({ envelope: [...envelope], data: lines.join("\r\n") });
          dataMode = false;
          socket.write("250 Message accepted\r\n");
        } else lines.push(line.replace(/^\.\./, "."));
      } else if (/^(EHLO|HELO) /i.test(line)) {
        socket.write("250-localhost\r\n250-AUTH PLAIN\r\n250 SIZE 1048576\r\n");
      } else if (/^AUTH PLAIN /i.test(line)) {
        socket.write("235 Authentication successful\r\n");
      } else if (/^MAIL FROM:/i.test(line)) {
        envelope = [line]; socket.write("250 OK\r\n");
      } else if (/^RCPT TO:/i.test(line)) {
        envelope.push(line); socket.write(rejectMail ? "550 Rejected\r\n" : "250 OK\r\n");
      } else if (/^DATA$/i.test(line)) {
        dataMode = true; lines = []; socket.write("354 End with a dot\r\n");
      } else if (/^QUIT$/i.test(line)) {
        socket.write("221 Bye\r\n"); socket.end();
      } else socket.write("250 OK\r\n");
    }
  });
});
const listen = server => new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", () => resolve(server.address().port));
});
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function run() {
  let app, browser;
  try {
    const smtpPort = await listen(smtp);
    const temporary = net.createServer();
    const appPort = await listen(temporary);
    await new Promise(resolve => temporary.close(resolve));
    const base = "http://127.0.0.1:" + appPort;
    app = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", String(appPort)], {
      env: { ...process.env, SMTP_HOST: "127.0.0.1", SMTP_PORT: String(smtpPort), SMTP_SECURE: "false",
        SMTP_USER: "test-user", SMTP_PASS: "local-test-password", SMTP_FROM: "sender@example.com",
        CONTACT_EMAIL: "owner@example.com", SMTP_ALLOW_INSECURE_LOCAL: "true", CONTACT_TRUST_PROXY: "false" },
      stdio: ["ignore", "ignore", "inherit"],
    });
    let ready = false;
    for (let i = 0; i < 100; i++) {
      try { if ((await fetch(base + "/contact")).ok) { ready = true; break; } } catch {}
      if (app.exitCode !== null) break;
      await sleep(150);
    }
    assert(ready, "Production server did not start. Run pnpm build first.");
    const html = await (await fetch(base + "/contact")).text();
    assert(!html.includes("local-test-password"), "SMTP secret appeared in HTML");
    const post = (body, origin = base) => fetch(base + "/api/contact", {
      method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body),
    });
    const valid = { name: "Test Visitor", email: "visitor@example.com", message: "A local contact form test.", website: "" };
    assert.equal((await post(valid, "https://other.example")).status, 403);
    assert.equal((await post({ ...valid, message: "short" })).status, 400);
    assert.equal((await post({ ...valid, website: "spam.example" })).status, 200);
    assert.equal(messages.length, 0, "Honeypot sent a message");

    const executablePath = [process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
      "C:/Program Files/Google/Chrome/Application/chrome.exe",
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(p => p && existsSync(p));
    browser = await chromium.launch({ executablePath, headless: true });
    const page = await browser.newPage();
    await page.goto(base + "/contact");
    await page.getByLabel("Name", { exact: true }).fill(valid.name);
    await page.getByLabel("Email", { exact: true }).fill(valid.email);
    await page.getByLabel("Message", { exact: true }).fill(valid.message);
    await page.getByRole("button", { name: "Send message" }).click();
    await page.getByText("Your message was sent successfully.").waitFor();
    assert.equal(messages.length, 1);
    assert.match(messages[0].envelope.join("\n"), /RCPT TO:<owner@example\.com>/i);
    assert.match(messages[0].data, /Reply-To: Test Visitor <visitor@example\.com>/i);
    assert.match(messages[0].data, /A local contact form test/);
    rejectMail = true;
    assert.equal((await post(valid)).status, 502);
    assert.equal(messages.length, 1);
    assert.equal((await post({ ...valid, name: "" })).status, 400);
    assert.equal((await post(valid)).status, 429);
    console.log("SMTP integration passed using a local sink. No external email was sent.");
  } finally {
    if (browser) await browser.close();
    if (app) app.kill();
    smtp.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });

