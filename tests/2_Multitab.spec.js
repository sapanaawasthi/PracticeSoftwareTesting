const { test, expect } = require('@playwright/test');

//First way to open Tab by using Method
test('Open and switch between multiple tabs', async ({ browser }) => {
  const context = await browser.newContext();
 
  const page1 = await context.newPage();
  await page1.goto('https://example.com');
  console.log('Tab 1 Title:', await page1.title());

  const page2 = await context.newPage();
  await page2.goto('https://playwright.dev');
  console.log('Tab 2 Title:', await page2.title());

  const page3 = await context.newPage();
  await page3.goto('https://amazon.in');
  console.log('Tab 3 Title:', await page3.title());
  
  // Switch to Tab 2 and click the 'Get started' link
  await page2.bringToFront();
  await page2.getByRole('link', { name: 'Get started' }).click();
  //open link in new tab from current page we use modifiers:["ControlOrMeta"]}
  await page2.getByRole('link',{name:'How to install Playwright'}).click({modifiers:["ControlOrMeta"]});
  await page2.getByRole('link',{name:'How to run the example test'}).click({modifiers:["ControlOrMeta"]});
  await page2.getByRole('link',{name:'How to open the HTML test report'}).click({modifiers:["ControlOrMeta"]});

  // Pause execution (Use 'await' and run with --headed flag)
  await page3.pause();
});

//Second way to open multi tab By using Prome.all and Varriable
test('Using Index for Multiple Tabs', async ({ browser }) => {
  const context = await browser.newContext();

  const page1 = await context.newPage();
  await page1.goto('https://playwright.dev');
  console.log('Tab 1 Title:', await page1.title());

  const page2 = await context.newPage();
  await page2.goto('https://amazon.in');

  await page1.bringToFront();
  await page1.getByRole('link', { name: 'Get started' }).click();

  // .first() aur button: 'middle' use karein taaki exact link naye tab mein khule
  const [installTab] = await Promise.all([
    context.waitForEvent('page'),
    page1.getByRole('link', { name: 'How to install Playwright' }).first().click({ button: 'middle' })
  ]);

  const [runTestTab] = await Promise.all([
    context.waitForEvent('page'),
    page1.getByRole('link', { name: 'How to run the example test' }).first().click({ button: 'middle' })
  ]);

  const [htmlReportTab] = await Promise.all([
    context.waitForEvent('page'),
    page1.getByRole('link', { name: 'How to open the HTML test report' }).first().click({ button: 'middle' })
  ]);

  // Ab directly kisi bhi variable par switch karein!
  await runTestTab.bringToFront();
  await runTestTab.waitForLoadState();
  await page1.pause();
  console.log('Switched to:', await htmlReportTab.title());
});


//Third way to open multi tab By using Prome.all and Index
test('Multiple Promise.all with Index', async ({ browser }) => {
  const context = await browser.newContext();

  // Index 0
  const page1 = await context.newPage();
  await page1.goto('https://playwright.dev');

  // Index 1
  const page2 = await context.newPage();
  await page2.goto('https://amazon.in');

  await page1.bringToFront();
  await page1.getByRole('link', { name: 'Get started' }).click();

  // 1st click -> Index 2 (Bina variable mein store kiye)
  await Promise.all([
    context.waitForEvent('page'),
    page1.getByRole('link', { name: 'How to install Playwright' }).first().click({ button: 'middle' })
  ]);

  // 2nd click -> Index 3
  await Promise.all([
    context.waitForEvent('page'),
    page1.getByRole('link', { name: 'How to run the example test' }).first().click({ button: 'middle' })
  ]);

  // 3rd click -> Index 4
  await Promise.all([
    context.waitForEvent('page'),
    page1.getByRole('link', { name: 'How to open the HTML test report' }).first().click({ button: 'middle' })
  ]);

  // Ab sabhi tabs ki list lein
  const allTabs = context.pages();

  // Directly Index se switch karein!
  await allTabs[2].bringToFront(); // 1st link
  await allTabs[3].bringToFront(); // 2nd link
  await allTabs[4].bringToFront(); // 3rd link
  console.log('Switched to Index 4:', await allTabs[4].title());
});

// Fourth way to open multiple loop
test('using for loop to open links', async ({ browser }) => {
  const context = await browser.newContext();
  const mainpage = await context.newPage(); // Direct mainpage bana sakte hain

  await mainpage.goto('https://playwright.dev');
  await mainpage.getByRole('link', { name: 'Get started' }).click();

  const TotalLinks = mainpage.locator('//*[normalize-space()="You will learn"]/following::ul[1]//a');
  await TotalLinks.first().waitFor();    
  const count = await TotalLinks.count(); 
  console.log('Total Links Count:', count);

  for (let i = 0; i < count; i++) {
    // 1. Wait for new tab and Ctrl/Cmd + Click simultaneously
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      TotalLinks.nth(i).click({ modifiers: ['ControlOrMeta'] }), // Works on both Windows & Mac
    ]);

    await newPage.waitForLoadState();
    console.log(`Tab ${i + 1} Title:`, await newPage.title());

    // 2. Verify title is not empty
    await expect(newPage).toHaveTitle(/.+/);

    // 3. Close child tab and switch back to 'mainpage' (Fixed spelling)
    await newPage.close();
    await mainpage.bringToFront();
  }
});





