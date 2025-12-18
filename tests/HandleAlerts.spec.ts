import {test, expect } from "playwright/test"

test('Handling Simple Alert', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.locator("[onclick='jsAlert()']").click()
    let alertMessage = page.locator("#result")
    await expect(alertMessage).toHaveText('You successfully clicked an alert')
    console.log('Alert handled successfully')

})
test('Sample Alert', async({page})=>{
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
  await page.locator("[onclick='jsAlert()']").click

  page.on('dialog',async(alert)=>{
  console.log("Alert Message=>",alert.message())
  alert.accept()
  })
  await page.locator("[onclick='jsAlert()']").click()
  let alertMessage = page.locator("#result")
  await expect(alertMessage).toHaveText('You successfully clicked an alert')

})
test('Prompt Alert - Ok button', async({page})=>{
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

  page.on('dialog', async(alert)=>{
    const alertMessage = alert.message()
    console.log('Alert Message=>',alertMessage)
    await alert.accept("Playwright") //click on Ok button
  })
  await page.locator("button[onclick='jsPrompt()']").click()
  expect(await page.locator('#result').textContent()).toEqual('You entered: Playwright')
})

test('Prompt Alert –Cancel button', async({page})=>{
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

  page.on('dialog', async(alert)=>{
    const alertMessage = alert.message()
    console.log('Alert Message=>',alertMessage)
    await alert.dismiss() //click on Cancel button
  })
  await page.locator("button[onclick='jsPrompt()']").click()
  expect(await page.locator('#result').textContent()).toEqual('You entered: null')
})