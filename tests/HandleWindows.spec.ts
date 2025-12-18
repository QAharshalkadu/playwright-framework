import {test, expect} from '@playwright/test';

test('Handle windows', async ({ page }) => {
await page.goto('https://demo.automationtesting.in/Windows.html');

let pages= page.context().pages();
console.log('No of pages before opening new tab:', pages.length);
console.log('New parent tab URL:', page.url());
console.log('New parent tab title:', await page.title());

//Click on "Open New Tab" button
const [newTab] = await Promise.all([
  page.waitForEvent('popup'),
  page.click("(//button[normalize-space()='click'])[1]")
])
await newTab.waitForLoadState();
pages= page.context().pages();
console.log('No of pages after opening new tab:', pages.length);

console.log('New child tab URL:', newTab.url());
console.log('Child page Title=>', await newTab.title())
await newTab.click(".DocSearch.DocSearch-Button")
await newTab.fill('.DocSearch-Input','Locator Starategies')
await newTab.close()
await page.waitForTimeout(3000);
await page.close();
});

test('Handling Single Window', async ({page}) => {
    await page.goto('https://demo.automationtesting.in/Windows.html')
    let pages = page.context().pages()
    console.log('No of pages before opening new window:', pages.length);//1
    console.log('Parent window Title:', await page.title());

    await page.click("[href='#Seperate']")
    const [newWindow] = await Promise.all([
    page.waitForEvent('popup'),
    page.click('[onclick="newwindow()"]')

])

await newWindow.waitForLoadState()

pages = page.context().pages()
console.log('After clicking, No of pages=',pages.length)

await newWindow.click('#docsearch-1 > button > span.DocSearch-Button-Container > span')
await newWindow.fill('#docsearch-input','Locator Strategies')
await newWindow.waitForTimeout(3000)

await newWindow.close()
await page.waitForTimeout(3000)
await page.close()

});