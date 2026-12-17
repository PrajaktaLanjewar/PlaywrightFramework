import {test,expect} from "@playwright/test";

test("First Test",async({page})=>
{
    await page.goto("https://www.google.com/")
    await page.waitForTimeout(5000)
    await page.close()
})

test("Flipkart Test",async({page})=>
{
    await page.goto("https://www.flipkart.com/")
    await page.waitForTimeout(5000)
    await page.close()
})