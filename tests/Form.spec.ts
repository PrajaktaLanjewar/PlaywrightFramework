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
    test("1. Page loading validation",async({page})=>{
        expect(page.url()).toContain("autoplay")
        expect(await page.title()).toContain("Web Automation Playground")
        await page.waitForTimeout(5000)
    })
    test("2. Input field validation for Full Name",async({page})=>{
        const fullName = page.getByLabel("Full name")
        await expect(fullName).toBeVisible()
        await expect(fullName).toBeEnabled()
        await expect(fullName).toHaveAttribute('maxlength','15')   // (attribute name, attribute value)
        await fullName.fill("Hello There!")
        await expect(fullName).toHaveValue("Hello There!")
        await page.waitForTimeout(5000)
    })
    test("3. Input Fields Validation for Address Multiline",async({page})=>{
        const address = page.getByLabel("Address")
        await expect(address).toBeVisible()
        await expect(address).toBeEnabled()
        await page.waitForTimeout(5000)
        await address.fill("Hello\nPlaywright")
        await expect(address).toHaveValue("Hello\nPlaywright")
        await page.waitForTimeout(5000)
    })
    test("4. Input Fields Validation for Email",async({page})=>{
        const email = page.getByLabel("Email")
        await expect(email).toBeVisible()
        await expect(email).toBeEnabled()
        await page.waitForTimeout(5000)
        await email.fill("abc@gmail.com")
        await expect(email).toHaveValue("abc@gmail.com")
        await page.waitForTimeout(5000)
    })
    test("5. Input field validation for Phone",async({page})=>{
        const phone = page.getByLabel("Phone")
        await expect(phone).toBeVisible()
        await expect(phone).toBeEnabled()
        await phone.fill('455362728')
        await expect(phone).toHaveValue('455362728')
        await page.waitForTimeout(5000)
    })
    test("6. Input field validation for Gender",async({page})=>{
        const maleRadio = page.getByRole('radio', { name: 'Male', exact: true })
        const femaleRadio = page.getByRole('radio', { name: 'Female', exact: true })
        await expect(maleRadio).toBeVisible()
        await expect(maleRadio).toBeEnabled()
        await expect(femaleRadio).toBeVisible()
        await expect(femaleRadio).toBeEnabled()
        await femaleRadio.check()
        await expect(femaleRadio).toBeChecked()
        await page.waitForTimeout(5000)
        await expect(maleRadio).not.toBeChecked()
        await page.waitForTimeout(5000)
    })
    // test("7. Checkbox Validation",async({page})=>{
    //     const sundayCheckBox = page.getByLabel("Sun",{exact:true})
    //     await sundayCheckBox.check()
    //     await page.waitForTimeout(3000)
    // })
    test("7. Checkbox AllDay Validation",async({page})=>{
        // const allDay = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
        // for(const day of allDay)
        // {
        //     const checkBox = page.getByLabel(day)
        //     await checkBox.check()
        //     await page.waitForTimeout(2000)
        // }
        const allDay = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
        const index = [1,3,5]
        for(const i of index)
        {
            //await allDay[i]
            await page.getByLabel(allDay[i]).check()
            await page.waitForTimeout(3000)
        }
        for(const i of index)
        {
            const checkBox = page.getByLabel(allDay[i])
            if(await checkBox.isChecked()){
                await checkBox.uncheck()
            }
        }
    })
})