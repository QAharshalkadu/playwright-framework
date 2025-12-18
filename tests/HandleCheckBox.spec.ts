import {test, expect } from "playwright/test"

test.only('Handling checkBox', async({page})=>{
    await page.goto('https://echoecho.com/htmlforms09.htm')

    const checkBoxSection = page.locator('.table5:nth-child(1)')

    const checkboxes = await checkBoxSection.locator('input').all()
    console.log('No of checkboxes=',checkboxes.length)

    // Check all the checkboxes is checked or not
    await expect(checkBoxSection.locator('input').nth(0)).not.toBeChecked()
    await expect(checkBoxSection.locator('input').nth(1)).toBeChecked()

    console.log('==============Displaying checkbox names=============')
    
    // Check the checkbox is not checked 
    for(let checkBox of checkboxes)
    {
       let checkBoxlabel = await checkBox.getAttribute('value')
         console.log(checkBoxlabel)
         if (await checkBox.isChecked()) 
         {
            await checkBox.uncheck()
         }else
         {
            await checkBox.check()
         }
         await page.waitForTimeout(3000)
    }

})
