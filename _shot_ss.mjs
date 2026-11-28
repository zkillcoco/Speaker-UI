import { chromium } from "file:///C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/playwright/index.mjs";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1100, height: 880 }, deviceScaleFactor: 2 });
await page.goto("https://speaker-control-demo.app.workbuddy.host/?sharecode=ML5CRY7AFA", { waitUntil: "load" });
await page.locator(".screen-off").first().waitFor({ timeout: 30000 });
await page.locator('[data-control="power"]').click({ force: true });
await page.locator(".home-watch-face").first().waitFor({ timeout: 30000 });
// 长按开启闹钟，再双击进编辑页（对齐截图状态）
const b = await page.locator('[data-control="eqAlarm"]').boundingBox();
await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
await page.mouse.down(); await page.waitForTimeout(1200); await page.mouse.up();
await page.waitForTimeout(500);
await page.locator('[data-control="eqAlarm"]').click({ force: true });
await page.waitForTimeout(320);
await page.locator('[data-control="eqAlarm"]').click({ force: true });
await page.waitForTimeout(1300);
await page.screenshot({ path: "_ss_alarm_edit.png" });
console.log("ok");
await browser.close();
