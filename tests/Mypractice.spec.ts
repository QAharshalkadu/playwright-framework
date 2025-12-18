// Save codegen generated script in workspace:
// npx playwright codegen -o record.spec.ts //Copy - Paste
// OR
// npx playwright codegen --output record.spec.ts //copy codes to file  

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('harshal');
  await page.getByRole('textbox', { name: 'First Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('kadu');
  await page.getByRole('textbox', { name: 'Last Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('harshalkadu2@gmail.com');
  await page.getByText('Male', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9637645517');
  await page.locator('#dateOfBirthInput').click();
  await page.getByRole('combobox').nth(1).selectOption('1992');
  await page.getByRole('option', { name: 'Choose Thursday, December 31st,' }).click();
  await page.locator('.subjects-auto-complete__value-container').click();
  await page.locator('#subjectsInput').fill('mytesting');
  await page.getByText('Sports').click();
  await page.getByText('Reading').click();
  await page.getByRole('button', { name: 'Select picture' }).click();
  await page.getByRole('button', { name: 'Select picture' }).setInputFiles('photo.png');
  await page.getByRole('textbox', { name: 'Current Address' }).click();
  await page.getByRole('textbox', { name: 'Current Address' }).fill('Amravati, maharashtra, India');
  await page.locator('div').filter({ hasText: /^Select State$/ }).nth(3).click();
  await page.locator('#react-select-3-input').fill('');
  await page.locator('#close-fixedban').click();
  await page.getByText('Select State').click();
  await page.getByText('NCR', { exact: true }).click();
  await page.locator('#city path').click();
  await page.getByText('Delhi', { exact: true }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.locator('[id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-Anchor_0"]').contentFrame().locator('html').click();
  await page.locator('#adplus-anchor').click();
  await page.getByRole('dialog', { name: 'Thanks for submitting the form' }).click();
});