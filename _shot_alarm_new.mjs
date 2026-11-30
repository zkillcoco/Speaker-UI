import { chromium } from "file:///C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/playwright/index.mjs";
const b = await chromium.launch(); const page = await b.newPage({ viewport:{width:1280,height:900} });
const errs=[]; page.on("pageerror",e=>errs.push(String(e)));
await page.goto("http://127.0.0.1:5173/",{waitUntil:"load"});
await page.locator(".screen-off").first().waitFor({timeout:25000});
await page.locator('[data-control="power"]').click({force:true});
await page.locator(".home-watch-face").first().waitFor({timeout:25000});
// 主页卡片进闹钟：主页 index 需切到闹钟卡片——直接双击闹钟键进编辑，再从编辑返回列表
await page.locator('[data-control="eqAlarm"]').dblclick({force:true});
await page.waitForTimeout(900);
await page.locator(".alarm-edit-screen").first().waitFor({timeout:8000});
await page.locator(".alarm-edit-screen").first().screenshot({path:"_ss_alarm_edit.png"});
await page.locator('[data-control="centerScreen"]').click({force:true});
await page.waitForTimeout(700);
await page.locator(".alarm-list-screen").first().screenshot({path:"_ss_alarm_list.png"});
console.log("list rows:", await page.evaluate(()=>[...document.querySelectorAll(".alarm-row")].map(n=>n.className+" | "+n.innerText.replace(/\n/g,"/"))));
console.log("pageerror:", errs.length?errs:"none");
await b.close();
