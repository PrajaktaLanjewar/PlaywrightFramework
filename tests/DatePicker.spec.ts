import {test,expect, Page} from "@playwright/test";
//function
async function selectDate(page:Page,targetYear :string,targetMonth:string,targetDay:string,isFuture?:boolean)
{
    
    while(true)
    {
    const currentMonth = await page.locator(".ui-datepicker-month").innerText();
    const currentYear = await page.locator(".ui-datepicker-year").innerText();
    if(currentMonth===targetMonth && currentYear===targetYear)
    {
        break;
    }
    if(isFuture)
    {
        await page.locator(".ui-datepicker-next").click();
       // await page.waitForTimeout(2000);
    }
    else
    {
        await page.locator(".ui-datepicker-prev").click();
       // await page.waitForTimeout(2000);
    }
    }
    
    await page.locator(".ui-datepicker-calendar td").filter({ hasText: targetDay }).first().click();
}

test("Validate JQuery date picker",async({page})=>
    {
        await page.goto("https://sdetqa.vercel.app/autoplay");
        const dateInput = page.locator("#datepicker1");
        await expect(dateInput).toBeVisible();
        await expect(dateInput).toBeEnabled();
        //1. Approach Direct Insert
        // await dateInput.fill("10/12/2026");
        //2. Selecting date through calender
        await dateInput.click();
        const targetYear="2026";
        const targetMonth="July";
        const targetDay="15";
        selectDate(page,targetYear,targetMonth,targetDay,false);

        await page.waitForTimeout(5000);
    })
