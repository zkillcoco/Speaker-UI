import { chromium } from "file:///C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/playwright/index.mjs";
const b = await chromium.launch(); const page = await b.newPage({ viewport:{width:1280,height:900} });
const longPress = async (sel, ms=2600) => { const bb = await page.locator(sel).boundingBox();
  await page.mouse.move(bb.x+bb.width/2, bb.y+bb.height/2); await page.mouse.down();
  await page.waitForTimeout(ms); await page.mouse.up(); };
await page.goto("http://127.0.0.1:5173/",{waitUntil:"load"});
await page.locator(".screen-off").first().waitFor({timeout:25000});
await page.locator('[data-control="power"]').click({force:true});
await page.locator(".home-watch-face").first().waitFor({timeout:25000});
// AUX 主页
await page.locator('[data-control="bluetooth"]').dblclick({force:true}); await page.waitForTimeout(700);
await page.locator('[data-control="light"]').click({force:true}); await page.waitForTimeout(350);
await page.locator('[data-control="play"]').click({force:true}); await page.waitForTimeout(700);
await page.locator(".home-watch-face").screenshot({path:"_ss_aux_plain.png"});
// Tx 小标
await page.locator('[data-control="auracast"]').click({force:true}); await page.waitForTimeout(900);
await page.locator('[data-control="centerScreen"]').click({force:true}); await page.waitForTimeout(700);
await page.locator(".home-watch-face").screenshot({path:"_ss_home_auracast.png"});
// 长按反馈页
await longPress('[data-control="auracast"]'); await page.waitForTimeout(500);
await page.locator(".screen-content").first().screenshot({path:"_ss_auracast_closed.png"});
await b.close(); console.log("ok");
