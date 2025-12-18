import { test, expect, devices } from '@playwright/test';

// test.use({
//   ...devices['iPhone 11'],
// });

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.getByLabel('Breadcrumbs').getByText('Installation').click();
  await page.getByRole('link', { name: 'How to run the example test' }).click();
  await expect(page.locator('#running-the-example-test')).toContainText('Running the Example');
});

// Notes: 29-10-2025
// —------------------------
// Codegen:

// npx playwright codegen

// npx playwright codegen –help

// Save codegen generated script in workspace:
// npx playwright codegen -o record.spec.ts
// OR
// npx playwright codegen --output record.spec.ts

// Use mobile device for test.
// test.use({
// …devices[‘iPhone 11’],
// });
