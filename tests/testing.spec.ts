import {test, expect } from "@playwright/test"

//
test('my testing 123', async({page})=>{

  await page.goto('https://www.saucedemo.com/inventory.html')
    const username = page.locator('#user-name')
    await username.fill('standard_user')
    const password = page.locator('#password')
    await password.fill('secret_sauce') 
    const loginButton = page.locator('#login-button').click()
    await expect(page).toHaveTitle('Swag Labs')
    console.log('login successful')

   const filteroptions = page.locator('.product_sort_container')
   await filteroptions.selectOption({ value: 'za' })
   await expect(page).toHaveURL(/.*inventory.html/)
   await expect(filteroptions).toHaveValue('za')
   const firstitem = await page.locator("a[id='item_3_title_link'] div[class='inventory_item_name ']")
   console.log('First item is:', await firstitem.textContent()) 
   
   await page.waitForTimeout(3000)


   const popupPromise = page.waitForEvent('popup');
await page.getByText('open the popup').click();
const popup = await popupPromise;
// Interact with the new popup normally.
await popup.getByRole('button').click();
console.log(await popup.title());

// Get all popups when they open
page.

})


