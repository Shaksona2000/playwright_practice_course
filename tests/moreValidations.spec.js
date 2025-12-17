const { test, expect } = require('@playwright/test');
test ("Popup validations", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect (page.locator("#displayed-text")).toBeVisible();
  await page.locator("#hide-textbox").click(); 
  await expect (page.locator("#displayed-text")).toBeHidden();
  page.on('dialog',dialog =>dialog.accept());
  await page .locator("#confirmbtn").click();
  await page.locator("#mousehover").hover();

 const frame =  page.frameLocator("#courses-iframe");
 await frame.locator("nav div div a[href*='/all-access-subscription']").click();
 await frame.locator("button.absolute").click();
 const textCheck = await frame.locator("div.text-2xl.font-bold.text-foreground").first().textContent();
 console.log(textCheck);
});