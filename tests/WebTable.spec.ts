import {test, expect, Page} from '@playwright/test'

test('No of Rows & Columns', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Identify webtable -- Approach 1
    let webtable = page.locator('#productTable')

    let rows = await webtable.locator('tbody>tr').all()
    console.log('No of Rows=',rows.length)
    expect(rows.length).toBe(5)

    let columns = await webtable.locator('th').all()
    console.log('No of Columns =',columns.length)
    expect(columns.length).toBe(4)

  //Approach -2

 let rows2 = await page.$$('#productTable tbody>tr')
 console.log('No of Rows =',rows2.length)

 let columns2 = await page.$$('#productTable th')
 console.log('No of Columns =',columns2.length)
})

test('Get data based on Row wise', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    //approach -1
    let rows = await page.locator('#productTable tbody>tr>td').allTextContents()
    console.log(rows)

        //approach -2
    let rows1 = await page.locator('#productTable tbody>tr').all()
    console.log('No of Rows',rows1.length)
    for(let row of rows1)
    {
        const rowData = await row.locator('td').allTextContents()
        console.log(rowData+"\n")
    }
})

test('Get Data - Row & Column wise', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    let webtable = page.locator('#productTable')

    let rows = await webtable.locator('tbody>tr').all()
    console.log('No of Rows=',rows.length)

    for(let row of rows) //rows
    {
        let cells = await row.locator('td').all()
        let rowData:string[]=[]
        for(let cell of cells) //columns
        {
            rowData.push(await cell.textContent()+' ')
        }
        console.log(rowData)
    }
})
// Select specific cell/product name
test('Select a product', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/')

  await selectProduct(page, 'Smartwatch')
  await selectProduct(page, 'Tablet')
  await selectProduct(page, 'Smartphone')

  await page.waitForTimeout(5000)
})

async function selectProduct(page: Page, productName: string) {
  const matchedRow = page.locator('#productTable tbody > tr').filter({
    hasText: productName
  })
  await matchedRow.locator('input[type="checkbox"]').check()
}

// Working with paginations
test.only('Printing all items from all pages Pagination table', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/')

//Indetifying WebTable
  const table = page.locator('#productTable');

//Identifying Rows & Columns
  const rows = table.locator('tbody tr');

//Indendifying Pages
    const pages = page.locator('#pagination li a');
    const totalPages = await pages.count();
    console.log('Total number of Pages : ' + totalPages); //4

    for (let p = 0; p < totalPages; p++) {
        if (p > 0) {
            await pages.nth(p).click();
        }
        for (let i = 0; i < await rows.count(); i++) {
            const row = rows.nth(i);
            const rowData = row.locator('td');
            for (let j = 0; j < await rowData.count(); j++) {
                const cellContent = await rowData.nth(j).textContent();
                console.log(cellContent);
            }
        }
    }
    await page.waitForTimeout(3000)
    await page.close();
});
