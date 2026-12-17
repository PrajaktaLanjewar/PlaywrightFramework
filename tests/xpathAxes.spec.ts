/* xpath - 
1. Absolute xpath - from root to element using /
example - /html/body/div[4]/div/div/div[3]/form/input[1]
2. Relative xpath - can be start from anywhere using //
//tagname[@atrribute='value']
//tagname[@attribute1='value1' and @attribute2='value2']
//tagname[@attribute1='value1'][@attribute2='value2']
//tagname[@attribute1='value1' or @attribute2='value2']
example - //a[@href='/news'] *news
*/
// id is unique in xpath so always search element by id if id is available
// xpath using text() - //*[text()='boAt, realme, Mivi & more'] (flipkart.com)
// xpath using last() - //div[@class='column customer-service']//li[last()] (demo web shop page)
// xpath using position() - //div[@class='column customer-service']//li[position()=3]
// contains(attribute,'value')

// html page - https://www.w3schools.com/html/html_tables.asp

import {test,expect} from "@playwright/test"

test("First Test",async({page})=>
{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")
    await page.waitForTimeout(3000)
    const germanyText = page.locator("//td[contains(text(),'Germany')]") //"td[text()='Germany']"
    await expect(germanyText).toHaveText("Germany")
    const parentrow = page.locator("//td[text()='Canada']//parent::tr")
    await expect(parentrow).toContainText("Yoshi")
    console.log(await parentrow.innerText())  //can use innerhtml() instead of innertext()
    const childTd = page.locator("//table[@id='customers']//tr[4]//child::td")
    console.log(await childTd.count())
    await expect(childTd).toHaveCount(3)
    const ancestor = page.locator("//td[text()='Austria']//ancestor::table")
    await expect(ancestor).toHaveAttribute('id','customers')
    const des = page.locator("//table[@id='customers']//descendant::td")
    console.log(await des.count())
    await expect(des).toHaveCount(18)
    const preceding = page.locator("//td[text()='Mexico']/preceding::td")
    console.log(await preceding.count())
    console.log(await preceding.allInnerTexts())
    await expect(preceding).toHaveCount(5)
    const following = page.locator("//td[text()='Mexico']/following::td")
    console.log(await following.count())
    console.log(await following.allInnerTexts())
    await expect(following).toHaveCount(32)
    const ps = page.locator("//td[text()='Mexico']/preceding-sibling::td")
    console.log(await ps.count())
    await expect(ps).toHaveCount(2)
    const fs = page.locator("//td[text()='Mexico']/following-sibling::td")
    console.log(await fs.count())
    await expect(fs).toHaveCount(0)
})

// "//td[text()='Mexico']/preceding-sibling::td" elder brothers
// "//td[text()='Mexico']/following-sibling::td" younger brothers