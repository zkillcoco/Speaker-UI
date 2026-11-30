import { chromium } from "file:///C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/playwright/index.mjs";
const b = await chromium.launch(); const page = await b.newPage({ viewport:{width:1280,height:900} });
const errs=[]; page.on("pageerror",e=>errs.push(String(e)));
const info = () => page.evaluate(() => ({
  page: document.querySelector(".screen-content")?.className ?? "",
  aria: document.querySelector(".screen-content")?.getAttribute("aria-label") ?? "",
  aura: !!document.querySelector('.home-device-status img[alt="Auracast 已开启"]'),
  tws: !!document.querySelector('.home-device-status img[alt="TWS 已开启"]'),
  text: document.body.innerText.slice(0,40).replace(/\n/g,"/"),
}));
await page.goto("http://127.0.0.1:5173/",{waitUntil:"load"});
await page.locator(".screen-off").first().waitFor({timeout:25000});
await page.locator('[data-control="power"]').click({force:true});
await page.locator(".home-watch-face").first().waitFor({timeout:25000});
await page.locator('[data-control="auracast"]').click({force:true});
await page.waitForTimeout(1200);
console.log("A 点按后:", JSON.stringify(await info()));
await page.locator('[data-control="centerScreen"]').click({force:true});
await page.waitForTimeout(600);
console.log("B 返回后:", JSON.stringify(await info()));
// Rx: 长按 2.6s
const bb = await page.locator('[data-control="auracast"]').boundingBox();
await page.mouse.move(bb.x+bb.width/2, bb.y+bb.height/2); await page.mouse.down();
await page.waitForTimeout(2600); await page.mouse.up();
await page.waitForTimeout(3200);
console.log("C 长按Rx后:", JSON.stringify(await info()));
await page.locator('[data-control="play"]').click({force:true}); await page.waitForTimeout(700);
console.log("D 确认加组:", JSON.stringify(await info()));
await page.locator('[data-control="centerScreen"]').click({force:true}); await page.waitForTimeout(600);
console.log("E 返回一次:", JSON.stringify(await info()));
await page.locator('[data-control="centerScreen"]').click({force:true}); await page.waitForTimeout(600);
console.log("F 返回两次:", JSON.stringify(await info()));
console.log("pageerror:", errs.length?errs:"none");
await b.close();
