import {test, expect} from 'playwright/test'

test('Getting no of options', async({page})=>{
  await page.goto('https://demo.automationtesting.in/Register.html')

//Approch-1
  const dropdown1 = page.locator("#Skills>option")
  console.log("No of Options1=", await dropdown1.count())
  await expect(dropdown1).toHaveCount(78)

//Approach-2
 const dropdown2 = await page.locator("#Skills>option").all()
 console.log("No of Options2=", dropdown2.length)
 expect(dropdown2).toHaveLength(78)

 //Approach-3
const dropdown3 = await page.$$("#Skills>option")
console.log("No of Options3=",dropdown3.length)
expect(dropdown2).toHaveLength(78)
})

test('Single dropdown', async({page})=>{
await page.goto('https://demo.automationtesting.in/Register.html')

//select the option based on value
await page.selectOption('#Skills',{value:'AutoCAD'})
await page.waitForTimeout(3000)
//select the option based on label
await page.selectOption('#Skills',{label:'Configuration'})
await page.waitForTimeout(3000)
//select the option based on index
await page.selectOption('#Skills',{index:77})
await page.waitForTimeout(3000)

})

test('verifying dropdown is multiple type or not', async({page})=>{
await page.goto('https://demo.automationtesting.in/Register.html')

const multipleType = await page.locator('#Skills').getAttribute('multiple')
if(multipleType!=null)
{
    console.log('dropdown is multi selection type')
}else{
    console.log('dropdown is single selection type')
}
})

test.only('Default/First option', async({page})=>{
await page.goto('https://demo.automationtesting.in/Register.html')
let firstOption1 = await page.locator('#Skills option').first().textContent()
let firstOption2 = await page.locator('#Skills option').nth(0).textContent()
let firstOption3 = await page.locator('#Skills option:checked').textContent()
console.log('Default selected option:', firstOption3)
await page.pause()
})

test.only('Random option', async ({ page }) => {
const options = await page.locator('#Skills option').all();
const total = options.length; //78

// random index from 0 to total-1
const randomIndex = Math.floor(Math.random() * total);

const randomOption = await options[randomIndex].textContent();
console.log(`Random Index: ${randomIndex}, Value: ${randomOption}`);

if (randomOption !== null) {
  await page.selectOption('#Skills', { label: randomOption });
} else {
  throw new Error('Selected option text was null');
}
await page.waitForTimeout(3000)
})
//Multi Selection Dropdown
test.only('Multi Selection', async({page})=>{
await page.goto('https://www.lambdatest.com/selenium-playground/select-dropdown-demo')
await page.selectOption('#multi-select',[
    {value:'Florida'},
    {label:'New York'},
    {index:7}
])
await page.waitForTimeout(3000)
})

test.only('Dynamic dropdown with search', async({page})=>{
await page.goto('https://demo.automationtesting.in/Register.html')

//click on select country dropdown
await page.locator("[role='combobox']").click()

await page.locator('#select2-country-results').locator("//li[text()='Japan']").click()
await page.waitForTimeout(3000)
await page.locator('#select2-country-results').locator('li',{hasText:'India'}).click()
await page.waitForTimeout(3000)

})


