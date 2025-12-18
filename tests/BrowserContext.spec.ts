import test from '@playwright/test';
import{chromium} from 'playwright';

test ("Test open url",async()=>{
const browser = await chromium.launch({headless:false});
const context = await browser.newContext();//new incognito  browser context
const page = await context.newPage();//new page
await page.goto('https://playwright.dev/');
await page.waitForTimeout(5000);
await browser.close();
});