const {test, expect } = require('@playwright/test');
 

test ('browser context test', async ({page})=>
{
   await page.goto ("https://rahulshettyacademy.com/client/");
   const userName= page.locator("#userEmail");
   await userName.fill("beridzeshalva200@gmail.com");

   const password= page.locator("#userPassword");
   await password.fill("S@hakoko1");

   const loginBtn= page.locator("#login");
   await loginBtn.click();

   await page.waitForLoadState('networkidle');
   const titles= await page.locator(".card-body b").allTextContents();
   console.log(titles);


   



});
