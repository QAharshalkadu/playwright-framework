import {test,  expect } from "playwright/test"

test('Handling checkBox', async({page})=>{
    await page.goto('https://echoecho.com/htmlforms10.htm')
let radioButtonSection = page.locator("//form/table[3]/tbody/tr/td")

let totalradioButtons = await radioButtonSection.locator("[name='group2']").all()
console.log("No of radio buttons in group2 =", totalradioButtons.length)

await expect(radioButtonSection.locator("[name='group2']").nth(0)).not.toBeChecked()
await expect(radioButtonSection.locator("[name='group2']").nth(2)).toBeChecked()

console.log('==============Displaying radio button names=============')

for (let radioButton of totalradioButtons)     
{
    let radioButtonLabel = await radioButton.getAttribute('value');
    if (await radioButton.isChecked()) {
        console.log(radioButtonLabel + " is selected");
    }
    if (radioButtonLabel === "Beer") {
        await radioButton.check();
    }
    await page.waitForTimeout(3000);
}

});