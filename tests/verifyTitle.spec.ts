import {test, expect} from '@playwright/test'

test('Verify Title',async({page})=>{
 await page.goto('http://google.com')
 const title = await page.title()
 console.log("Title=>",title)
 await expect.soft(page).toHaveTitle("Google")
 const url =  page.url()
 await expect(page).toHaveURL(url)
 console.log("====Program execution is done======")
})