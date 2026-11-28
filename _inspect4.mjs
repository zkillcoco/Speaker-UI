import { chromium } from "file:///C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/playwright/index.mjs";
for (const [name, args] of [["gpu-default", []], ["gpu-disabled", ["--disable-gpu"]]]) {
  const browser = await chromium.launch({ args });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto("http://127.0.0.1:5173/", { waitUntil: "load" });
  await page.locator(".screen-off").first().waitFor({ timeout: 15000 });
  await page.locator('[data-control="power"]').click({ force: true });
  await page.locator(".home-watch-face").first().waitFor({ timeout: 20000 });
  await page.locator('[data-control="bluetooth"]').click({ force: true });
  await page.waitForTimeout(5000);
  await page.locator('[data-control="play"]').click({ force: true });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `_shot_${name}.png`, clip: { x: 300, y: 150, width: 200, height: 450 } });
  console.log(name, "done");
  await browser.close();
}
