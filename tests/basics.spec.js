const {test, expect } = require('@playwright/test');
const { use } = require('react');
 

test('browser context test', async ({browser})=>
{
   


   const context = await browser.newContext();
   const page = await context.newPage();

   const userName= page.locator("#username");
   const password= page.locator("#password");
   const signInBtn= page.locator("#signInBtn");
   const cardTitles= page.locator(".card-body a");


   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());
   await userName.fill("rahulshettyacademy");
   await password.fill("learning");
   await signInBtn.click();

   // console.log(await page.locator("[style*='block']").textContent());
   // await expect(page.locator("[style*='block']")).toContainText("Incorrect");

  // console.log(await cardTitles.nth(0).textContent());
   const allTitles= await cardTitles.allTextContents();
   console.log(allTitles);



});
test('UI controls', async ({page})=>
{

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      const userName= page.locator("#username");
   const password= page.locator("#password");
   const signInBtn= page.locator("#signInBtn");
   const dropdown= page.locator("select.form-control");
   const documenLink = page.locator("a[href*='documents-request']");
   await dropdown.selectOption("consult");
   await page.locator("label.customradio").last().click();
   await page.locator("button#okayBtn").click();
   await expect(page.locator("label.customradio").last()).toBeChecked();
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck();
   expect(page.locator("#terms")).not.toBeChecked();
   await expect(documenLink).toHaveAttribute("class","blinkingText");

 

});

test.only('Child window handling', async ({browser})=>
{


   const context = await browser.newContext();
   const page = await context.newPage();
   const userName= page.locator("#username");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documenLink = page.locator("a[href*='documents-request']");

 const newPage = Promise.all([
   context.waitForEvent('page'),
   documenLink.click()
   ]);
   text = await (await newPage).locator(".red").textContent();
   const arrayText = text.split("@");
   const domain = arrayText[1].split(" ")[0];
   console.log(domain);
   await userName.fill(domain);
   console.log(await userName.textContent());

});