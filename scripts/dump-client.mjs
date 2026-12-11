/** Prints document.documentElement.outerHTML after the page settles. */
import { chromium } from "playwright";

const url = process.env.CHECK_URL || "http://127.0.0.1:8080/hossein-yahyapour/fa/";
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
console.log(await page.evaluate(() => document.documentElement.outerHTML));
await browser.close();
