import {test,expect} from "@playwright/test"

test("Validate the title",async({page})=>
{   
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const title = page.locator("h3",{hasText:" Dynamic System Processes Table"})
    await expect(title).toBeVisible()
    const rows = await page.locator("#taskTable tbody tr").all()
    console.log(rows.length)
    expect(rows.length).toBeGreaterThan(0)
    
    for(let r of rows) //row
    {
        for(let i=0;i<=rows.length;i++) // number columns
        {
        //console.log(await row.allInnerTexts())
        const data = await r.locator("td").nth(i).innerText()
        console.log(data)
        }
    }
    await page.waitForTimeout(5000)
    await page.close()
})