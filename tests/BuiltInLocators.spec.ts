import {test,expect} from "@playwright/test";

// test("Verify that we are on Playwright Locators page",async({page})=>
// {
//     await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
//     let title : string = await page.title()
//     console.log(title)
//     expect(title).toEqual("Playwright Locators Demo")
//     const pwlocators = page.getByText("You can practice using various Playwright locators on this page.") //identify element on webpage
//     await expect(pwlocators).toBeVisible()
//     const listItemLocator = page.getByText("List item 1")
//     await expect(listItemLocator).toBeVisible()
//     const specialLocator = page.getByText("Special: Unique text identifier")
//     await expect(specialLocator).toContainText("Unique text")
//     await page.waitForTimeout(5000)
//     await page.close()
// })

// getByText - match visible text content on the page
// use this locator to find the elements with tag like div, span, p,etc..

/* getByRole()
find the element by role with accessible name
button,checkbox,heading,link,etc...
*/
/*  1. open the web page
    2. verify the title
    3. verify heading is present on the top of webpage or not
*/

test("Verify that we are on Playwright Locators page",async({page})=>
{
    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title : string = await page.title()
    console.log(title)
    expect(title).toEqual("Playwright Locators Demo")
    const playwrightHeading = page.getByRole('heading',{name:'Playwright Locators'})
    await expect(playwrightHeading).toHaveText('Playwright Locators')
    const listItems = page.getByRole("listitem")
    const productsLink = listItems.getByRole('link',{name:'Products'})
    await page.waitForTimeout(5000)
    await expect(productsLink).toBeVisible()
    const acceptTerms = page.getByRole('checkbox',{name:' Accept terms '})
    await acceptTerms.click()
    const userNameTextBox = page.getByRole("textbox",{name:'Username:'})
    userNameTextBox.fill("Prajakta Pise")
    await page.waitForTimeout(5000)
    await page.close()
}) 

