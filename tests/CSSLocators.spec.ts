/*
page.locator(css/xpath)

CSS Selector methods - commonly used
1. Relative CSS ->
classname -> .classname or tagname.classname
    example -> .header-menu or div.header-menu
id -> #id
    example -> #pollanswers-1 or input#pollanswers-1
attribute -> [attribute=value] or tagname[attribute=value]
    example -> [type=radio] or input[type=radio]

2. Absolute CSS -> (never preferred)
exmaple -> body>div.master-wrapper-page>div.master-wrapper-content>div.header-menu
*/

import {test,expect} from "@playwright/test"
import { beforeEach } from "node:test"
test.beforeEach(async({page})=>
{
    await page.goto("https://demowebshop.tricentis.com")
    // locator --> .header>a>img -- [alt='Tricentis Demo Web Shop']
    const logo = page.locator("[alt='Tricentis Demo Web Shop']")
    await expect(logo).toBeVisible()
})

test.afterEach(async({page})=>
{
    page.close()
})
// locator --> by id - #small-searchterms ; attribute-->[name='q'] ; 
// classname--> .search-box-text or .ui-autocomplete-input (part of classname also works)

test("",async({page})=>
{
    // const searchBox = page.locator("#small-searchterms") with ID
    // const searchBox = page.locator("[name='q']") with attribute
    // const searchBox = page.locator(".ui-autocomplete-input") with classname
    // const searchBox = page.locator(".ui-autocomplete-input[name='q']") with class+attribute
    const searchBox = page.locator("[id*='searchterms']") // using contains *
    searchBox.fill("14.1-inch Laptop")
    await page.waitForTimeout(3000)
    await page.locator("[value='Search']").click()
    await expect(page.locator(".product-title>a")).toHaveText("14.1-inch Laptop")
    await page.waitForTimeout(5000)
})

/* SearchBox locators
search with attribute - [name='q']
with classname - (".ui-autocomplete-input")
with class+atrribute - (".ui-autocomplete-input[name='q']") -- tagname.class[attribute='value']
*/

/* Advanced CSS Locators (uses with attribute)
1. Contains (*) --> using * we can locate the element (* means contains)
page.locator("[id*='searchterms']") [src*='DefaultClean']
2. Starts with (^) [src^='/Themes']
3. Ends with ($) [src$='/logo.png']
*/

/* Parent child relation 
parent>child
*/