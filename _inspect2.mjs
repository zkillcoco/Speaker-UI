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
const out = await page.evaluate(() => {
  const root = document.querySelector(".speaker-screen");
  const rows = [];
  const walk = (el, depth) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const bg = cs.backgroundColor;
    const bgi = cs.backgroundImage !== "none" ? "IMG" : "";
    if (bg !== "rgba(0, 0, 0, 0)" || bgi || el.className.toString().includes("lyrics"))
      rows.push(`${"  ".repeat(depth)}${el.tagName}.${String(el.className).slice(0,42)} ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} bg=${bg} ${bgi} rad=${cs.borderRadius} ov=${cs.overflow}`);
    [...el.children].forEach((c) => walk(c, depth + 1));
  };
  walk(root, 0);
  return { rows, screenBox: root.getBoundingClientRect().toJSON(), dpr: devicePixelRatio, vw: innerWidth };
});
console.log(JSON.stringify(out, null, 1));
await page.screenshot({ path: "_dbg_lyrics.png" });
await browser.close();
