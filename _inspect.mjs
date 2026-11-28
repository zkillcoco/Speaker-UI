import { chromium } from "file:///C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/playwright/index.mjs";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://127.0.0.1:5173/", { waitUntil: "load" });
await page.locator(".screen-off").first().waitFor({ timeout: 15000 });
await page.locator('[data-control="power"]').click({ force: true });
await page.locator(".home-watch-face").first().waitFor({ timeout: 20000 });
await page.locator('[data-control="bluetooth"]').click({ force: true });
await page.waitForTimeout(5000);
await page.locator('[data-control="play"]').click({ force: true });
await page.waitForTimeout(2500);
const info = await page.evaluate(() => {
  const pts = [[352, 260], [352, 500], [370, 420]];
  return pts.map(([x, y]) => {
    const els = document.elementsFromPoint(x, y).slice(0, 4).map((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return `${el.tagName}.${el.className}`.slice(0, 80) +
        ` | bg=${cs.backgroundColor} | rect=${Math.round(r.x)},${Math.round(r.y)},${Math.round(r.width)}x${Math.round(r.height)} | z=${cs.zIndex}`;
    });
    return { pt: `${x},${y}`, els };
  });
});
console.log(JSON.stringify(info, null, 1));
await browser.close();
