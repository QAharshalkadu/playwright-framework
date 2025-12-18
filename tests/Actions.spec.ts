import {test, expect } from "@playwright/test"

test('Mouse hover', async({page})=>{

  await page.goto('https://www.americangolf.co.uk/')

  const golfclubs = page.locator("//a/p[text()='Golf Clubs']")
  await golfclubs.hover()

  //await page.waitForTimeout(3000)
  await page.click("[data-tid='banner-accept']")
  await golfclubs.hover()


  await page.locator("(//a[text()='Shoes'])[2]").click()
  console.log('Title=>', await page.title())
  
})
  // Right click on element Action
  test('Right click', async({page})=>{
  await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html')

  const rightclickmeButton = page.locator("//span[text()='right click me']")
  await rightclickmeButton.click({button:'right'})

  await page.waitForTimeout(3000)
})
// Double click on element Action

  test('Double click', async({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/')

  const copyTextButton = page.locator("[ondblclick='myFunction1()']")
  await copyTextButton.dblclick()

  const field2 = page.locator('#field2')
  const field2Value = await field2.inputValue()
  console.log('Field2 Value=', field2Value) 
  await expect(field2).toHaveValue('Hello World!')

  await page.waitForTimeout(3000)

})
// Drag and Drop Action
test('Drag & Drop', async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
let source = page.locator('#draggable')
let target = page.locator('#droppable')

//Approach-1
await source.dragTo(target)
await page.waitForTimeout(3000)

//Approach-2
// await source.hover()
// await page.mouse.down()

// await target.hover()
// await page.mouse.up()

// await page.waitForTimeout(3000)

})

test.only('Keyboard Actions', async({page})=>{
await page.goto('https://gotranscript.com/text-compare')
let textBox1 = page.locator("[name='text1']")
await textBox1.fill('Welcome To Playwright Automation')

//selecting the text
await page.keyboard.press('Meta+A')

//copying the text
await page.keyboard.press('Meta+C')

await page.keyboard.press('Tab')

await page.keyboard.press('Meta+V')

await page.waitForTimeout(3000)


})
//Scroll to bottom of the page action

test.only('Scroll to bottom', async ({ page }) => {
await page.goto('https://playwright.dev/');

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(2000); // Just to observe
});

//Scroll to specific element action

test('Scroll to specific element', async ({ page }) => {
await page.goto('https://playwright.dev/');

const element = page.locator('text=Get Started');
await element.scrollIntoViewIfNeeded();  // Ensures element is visible
await element.click();
await page.waitForTimeout(2000);
});

//Scroll by pixel action
test('Scroll to specific element by pixel', async ({ page }) => {
await page.goto('https://playwright.dev/');

const element = page.locator('text=Get Started');
// Scroll down 500px
await page.evaluate(() => window.scrollBy(0, 500));
await page.waitForTimeout(2000);

// Scroll up 300px
await page.evaluate(() => window.scrollBy(0, -300));
await page.waitForTimeout(2000);
});
