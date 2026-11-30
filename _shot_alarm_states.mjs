import { chromium } from "file:///C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/playwright/index.mjs";
const b = await chromium.launch(); const page = await b.newPage({ viewport:{width:1280,height:900} });
await page.goto("http://127.0.0.1:5173/",{waitUntil:"load"});
await page.locator(".screen-off").first().waitFor({timeout:25000});
await page.locator('[data-control="power"]').click({force:true});
await page.locator(".home-watch-face").first().waitFor({timeout:25000});
const c = async (k) => { await page.locator(`[data-control="${k}"]`).click({force:true}); await page.waitForTimeout(380); };
await page.locator('[data-control="eqAlarm"]').dblclick({force:true}); await page.waitForTimeout(700);
// 分钟光标
await c("light");
await page.locator(".alarm-edit-screen").screenshot({path:"_ss_alarm_minute.png"});
// 铃声 + 音量浮层
await c("light"); await c("light");
await page.locator(".alarm-edit-screen").hover();
for (let i=0;i<3;i++){ await page.mouse.wheel(0,120); await page.waitForTimeout(120); }
await page.locator(".volume-overlay").first().waitFor({timeout:3000});
await page.locator(".volume-overlay").first().screenshot({path:"_ss_alarm_volume.png"});
await b.close(); console.log("ok");
