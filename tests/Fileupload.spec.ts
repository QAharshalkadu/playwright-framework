import test, { expect } from "@playwright/test";

test('Upload multiple Files – Approach 1', async({page})=>{
  await page.goto('https://blueimp.github.io/jQuery-File-Upload/');
  await page.setInputFiles("[name='files[]']",['Fileuploads/playwright1.jpg','Fileuploads/playwright2.jpg']);
  await page.waitForTimeout(2000);
})

test('Upload multiple Files – Approach 2', async({page})=>{
  await page.goto('https://blueimp.github.io/jQuery-File-Upload/');

  const uploadFile = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator('input[name="files[]"]').click()
  ]);

  await uploadFile[0].setFiles('Fileuploads/playwright1.jpg');
  await page.waitForTimeout(2000);

  let fileNames = ['Fileuploads/playwright1.jpg','Fileuploads/playwright2.jpg']
  await uploadFile[0].setFiles(fileNames);
  await page.waitForTimeout(2000);
})

