import {test,expect} from "@playwright/test"
import { close } from "node:inspector/promises"

const pageURL ="https://www.flipkart.com"
test.describe("Flipkart",()=>{
    test.beforeEach("",async({page})=>{
        await page.goto(pageURL)
       // await expect(page.getByText("Flipkart")).toBeVisible()
        await page.waitForTimeout(3000)
    })
    test.afterEach(async({page})=>{
        await page.close()
    })
    test("close the popup",async({page})=>{
        const closeButton = page.getByText("✕",{exact:true})
        if(await closeButton.isVisible())
        {
            await closeButton.click()
        }
        await page.waitForTimeout(3000)
        const searchBox = page.locator("//input[@name='q']").first()
        await searchBox.fill("smart")
        await page.waitForTimeout(3000)
    })
})