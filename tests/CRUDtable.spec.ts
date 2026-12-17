import {test,expect} from "@playwright/test"
    // test.beforeAll("Before All Test",async({})=>
    // {
        
    // })
    test("Validate the title",async({page})=>
        {
        // 1. Validate the "Web Table with CRUD"
        await page.goto("https://sdetqa.vercel.app/autoplay")
        const title = page.locator("h3",{hasText:"Web Table with CRUD"})
        await expect(title).toBeVisible()
        // 2. Validate table contains Alice and Bob record
        const crudTable = page.locator("#dynamicTable")
        const aliceRecord = page.locator("tbody tr",{hasText:"Alice"})
        const bobRecord = page.locator("tbody tr",{hasText:"Bob"})
        await expect(aliceRecord).toBeVisible()
        await expect(bobRecord).toBeVisible()
        await expect(crudTable.locator("tbody tr")).toHaveCount(2)
        // 3. Validate the CRUD table heading
        console.log(await crudTable.locator("thead th").allInnerTexts())
        await expect(crudTable.locator("thead th")).toHaveText([ '#', 'Name', 'Role', 'Action' ])
        // 4. Validate the add record functionality
        const newName = page.locator("#newName")
        const newRole = page.locator("#newRole")
        const addButton = page.locator("button",{hasText:"Add"})
        await expect(newName).toBeVisible()
        await expect(newName).toBeEnabled()
        await expect(newRole).toBeVisible()
        await expect(newRole).toBeEnabled()
        await expect(addButton).toBeEnabled()
        await newName.fill("test")
        await newRole.fill("testing")
        await addButton.click()
        const testRecord = page.locator("tbody tr",{hasText:"test"})
        await expect(testRecord).toBeVisible()
        await expect(crudTable.locator("tbody tr")).toHaveCount(3)
        // 5. Delete row
        
        await page.waitForTimeout(5000)
        await page.close()
    })