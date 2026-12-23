const {test,expect}= require('@playwright/test');

test ('method1',async ({browser})=>
{
const context = await browser.newContext();
const page1 = await context.newPage();
const page2 = await context.newPage();
const page3 =await context.newPage();

await page1.goto('https://example.com');
console.log('Page Tittle1:',await page1.title());

await page2.goto('https://playwright.dev');
console.log('Page Tittle2:',await page2.title());

await page3.goto('https://google.com');
console.log('Page Tittle3:',await page3.title());

await page2.bringToFront();
await page2.getByRole('link', { name: 'Get started' }).click();

const totalLinks = await page2.locator('//*[normalize-space()="You will learn"]/following::ul[1]//a');
await totalLinks.first().waitFor();
const Count = await totalLinks.count();

//console.log("Print link count:",Count);

// for (let i=0;i<Count;i++)
// {
//    const[newPage]= Promise.all([
//    context.waitForEvent('page'),
//    totalLinks.nth(i).click({modifiers:['ControlOrMeta']}),
//    ]) 


// }    

});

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