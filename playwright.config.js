// // @ts-check
// const { devices } = require('@playwright/test');

// const config = {
//   testDir: './tests',
//   retries :0,
  
//   /* Maximum time one test can run for. */
//   timeout: 30 * 1000,
//   expect: {
  
//     timeout: 5000
//   },
  
//   reporter: 'html',
//   /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
//   use: {

//     browserName : 'chromium',
//     headless : true,
//     screenshot : 'on',
//     trace : 'on',//off,on
    
    
    
//   },


// };

// module.exports = config;



import { defineConfig, devices } from '@playwright/test';


const config= ({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    /**
     * Maximum time expect() should wait for the condition to be met.
     * For example in `await expect(locator).toHaveText();`
     */
    timeout: 5000
  },
  reporter : 'html',

  use:{
    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'on',
    //trace : 'only-on-failure'

  }
  
  });
module.exports = config;