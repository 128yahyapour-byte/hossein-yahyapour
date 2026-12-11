/**
 * Loads the built site in headless Chromium and prints every console
 * error/warning (hydration mismatches included) with full stacks, so CI logs
 * show exactly where they come from.
 */
import { chromium } from "playwright";

const url = process.env.CHECK_URL || "http://127.0.0.1:8080/hossein-yahyapour/fa/";

const browser = await chromium.launch();
const page = await browser.newPage();

const messages = [];
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") {
    messages.push(`[${m.type()}] ${m.text()}`);
  }
});
page.on("pageerror", (e) => {
  messages.push(`[pageerror] ${e.message}\n${e.stack ?? ""}`);
});
page.on("response", (r) => {
  if (r.status() >= 400) messages.push(`[HTTP ${r.status()}] ${r.url()}`);
});

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(4000);

console.log(messages.length ? messages.join("\n---\n") : "NO console errors/warnings.");
await browser.close();
