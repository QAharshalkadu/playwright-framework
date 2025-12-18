import {test, expect} from '@playwright/test'

test("Identifying element", async({page})=>
{
  await page.goto('http://google.com')

  //Approach -1:Identifying searchbox
  const searchBox = page.locator('#APjFqb')
  //Enter "Playwright" in the searchbox
  await searchBox.fill("Playwright")

  await page.waitForTimeout(2000)
  await page.locator('#APjFqb').fill("Automation")

  await page.waitForTimeout(2000)

  //Approach -2
  await page.fill('//*[@id="APjFqb"]',"Cypress")
  await page.waitForTimeout(2000)

  //using properties
  await page.locator('id=APjFqb').clear()
  await page.locator('id=APjFqb').pressSequentially('Web Automation')
  await page.waitForTimeout(2000)
})