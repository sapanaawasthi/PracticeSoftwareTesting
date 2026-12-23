// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const IGNORED_FILES = [
  '**/1_RegisterLogin_POM.spec.js',
  '**/2_Multitab.spec.js',
  '**/3_Test.spec.js',
];

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  testIgnore: IGNORED_FILES,

  reporter: [
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],

  use: {
    baseURL: 'https://practicesoftwaretesting.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
  },

  projects: [
    
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },    
     
    
    
    // 1. सिंगल अकाउंट वाले टेस्ट्स (Chrome पर, 1-1 करके चलेंगे)
   /*
    {
      name: 'single-account-sequential',
      testMatch: /.*\.serial\.spec\.js/,
      fullyParallel: false,
      workers: 1,
      use: { ...devices['Desktop Chrome'] },
    },
    */  
     /*
    {
      name: 'default-parallel',
      testIgnore: [/.*\.serial\.spec\.js/, ...IGNORED_FILES],
      use: { ...devices['Desktop Chrome'] },
    },
    */
  ],
});
