import {test, expect, Page} from '@playwright/test'

// Working with Pagination WebTable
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