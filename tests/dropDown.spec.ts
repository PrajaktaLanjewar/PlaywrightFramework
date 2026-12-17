import {test,expect} from "@playwright/test"

const pageURL ="https://sdetqa.vercel.app/autoplay"
test.describe("Data Entry Form",()=>{
    test.beforeEach("",async({page})=>{
        await page.goto(pageURL)
        await expect(page.getByText("Autoplay")).toBeVisible()
    })
    test.afterEach("",async({page})=>{
        await page.close()
    })
    test("Single Dropdown Selection",async({page})=>{
        const countrySelect = page.locator("#country")
        await expect(countrySelect).toBeVisible()
        await expect(countrySelect).toHaveValue('india')
        // select USA
        countrySelect.selectOption({label : 'USA'})
        await expect(countrySelect).toHaveValue('usa')
        await page.waitForTimeout(3000)
        countrySelect.selectOption({value:'uk'})
        await expect(countrySelect).toHaveValue('uk')
        await page.waitForTimeout(3000)
        countrySelect.selectOption({label:'France'})
        await expect(countrySelect).toHaveValue('france')
        await page.waitForTimeout(3000)
        countrySelect.selectOption({index:3})
        await expect(countrySelect).toHaveValue('germany')
        await page.waitForTimeout(3000)
        countrySelect.selectOption({index:4,label:'France'})
        await expect(countrySelect).toHaveValue('france')
        await page.waitForTimeout(3000)
        const countCountry=countrySelect.locator('option');
        console.log(await countCountry.count());
        console.log(await countCountry.allTextContents());
        const allElements = await countCountry.allTextContents();
        expect(allElements).toContain('Germany');
        for (let ele of allElements)
        {
            console.log(ele);
        }
    })
})