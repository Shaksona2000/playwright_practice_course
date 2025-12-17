const {test, expect } = require('@playwright/test');
 

test('Web Client App Login Otherway', async ({page})=>
{
   
   
   const email = "beridzeshalva200@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto ("https://rahulshettyacademy.com/client/");
   const userName= page.getByPlaceholder("email@example.com");
   await userName.fill(email);

   const password= page.getByPlaceholder("enter your passsword");
   await password.fill("S@hakoko1");

   const loginBtn= page.getByRole("button",{name:"Login"});
   await loginBtn.click();

    await page.waitForLoadState('networkidle');
    const titles= await page.locator(".card-body b").allTextContents();
   // console.log(titles);

   await page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button", {name: "Add To Cart"}).click();

   // const count = await products.count();
   // for (let i =0; i< count; i++){
   //   if(await products.nth(i).locator("b").textContent()=== productName)
   //    {
   //       await products.nth(i).locator("text= Add To Cart").click();
   //       break;
   //    }

   // }
   await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();

//await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
})