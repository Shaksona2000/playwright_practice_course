const {test, expect, request} = require('@playwright/test');
const{APiUtils} = require('../utils/APiUtils');
const loginPayLoad = {userEmail:"beridzeshalva200@gmail.com",userPassword:"S@hakoko1"};
const orderPayload = {orders:[{country:"Georgia",productOrderedId:"6262e95ae26b7e1a10e89bf0"}]};

 
let response
test.beforeAll(async () => {

   console.log(loginPayLoad)
  // Setup code if needed
  const apiContext = await request.newContext();
  const APiUtils = new APiUtils(apiContext, loginPayLoad);
  response = await APiUtils.createOrder(orderPayload);

});

test.beforeEach(async () => {
  // Setup code if needed
});


test ('Place the order', async ({page})=>
{
   const ApiUtils = new ApiUtils(apiContext,loginPayload);
   const orderId = createOrder(orderPayload);
   await page.addInitScript(value => {
      window.localStorage.setItem('token', value);
   }, response.token);

   const email = "beridzeshalva200@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
    await page.goto ("https://rahulshettyacademy.com/client/");
   //const userName= page.locator("#userEmail");
  // await userName.fill(email);

   // const password= page.locator("#userPassword");
   // await password.fill("S@hakoko1");

   // const loginBtn= page.locator("#login");
  // await loginBtn.click();

   //  await page.waitForLoadState('networkidle');
   //  const titles= await page.locator(".card-body b").allTextContents();
   // // console.log(titles);

   // const count = await products.count();
   // for (let i =0; i< count; i++){
   //   if(await products.nth(i).locator("b").textContent()=== productName)
   //    {
   //       await products.nth(i).locator("text= Add To Cart").click();
   //       break;
   //    }

   // }
//    await page.locator("[routerlink*='cart']").click();
//    await page.locator("div li").first().waitFor();
//   const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
//   expect(bool).toBeTruthy();

//   await page.locator("text=Checkout").click();
//   await page.locator("[placeholder*='Country']").pressSequentially('geo',{delay:100});
//   const dropDown = page.locator(".ta-results");
//   await dropDown.waitFor();
//   const optionsCount = await dropDown.locator("button").count();
//   const options = dropDown.locator("button");
  
//   for(let i=0; i <  optionsCount; i++){
//    const text = await options.nth(i).textContent();
//    if (text.trim() === "Georgia"){
//      await options.nth(i).click();
      
//       break; 
//    }
//   }

//   await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
//   await page.locator(".action__submit").click();
//   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
//   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

//   console.log(orderId);
  await page.locator("button[routerlink*='myorders']").click();
     await page.locator("tbody").waitFor();

   const rows = page.locator("tbody tr");
   const rowCount = await rows.count();
   for (let i=0; i< rowCount; i++){
      const rowOrderid = await rows.nth(i).locator("th").textContent();
      if (response.orderId.includes(rowOrderid)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetailsPage = await page.locator(".col-text").textContent();
   console.log(orderIdDetailsPage);
   expect(response.orderId.includes(orderIdDetailsPage)).toBeTruthy();
});