import { test } from '@playwright/test';

test('Count all links', async ({ page }) => {

    await page.goto('https://www.google.com');

    const links = page.locator('a');

    const totalLinks = await links.count();

    console.log('Total links:', totalLinks);

    for (let i = 0; i < totalLinks; i++) {

        const text = await links.nth(i).innerText();

        const url = await links.nth(i).getAttribute('href');

        console.log(text, url);
    }
});