import {test,expect} from "@playwright/test"
test("Verify Add to cart for Product2",async({page}) =>
{
    //1. open the page
    await page.goto("https://sdetqa.vercel.app/filters_practice.html")
    //2. verify you are on correct page by checking "🧪 Playwright · filter lab"
    const headingText = page.getByRole('heading',{name:'🧪 Playwright · filter lab'})
    await expect(headingText).toBeVisible()
    //3. Locate  "Product2"
    const liProduct2 = page.getByRole("listitem").filter({hasText:'Product 2'})
    await page.waitForTimeout(5000)
    //4. Find "Add to cart" button
    const addToCartButton = liProduct2.getByRole('button',{name:'Add to cart'})
    await expect(addToCartButton).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close()

})
//sdetqa.vercel.app/autoplay

// chaining of filters
test("Find Say GoodBye button for John",async({page}) =>
{
    await page.goto("https://sdetqa.vercel.app/filters_practice.html")
    //chaining
    const goodByeButton =   page.getByRole("listitem")
      .filter({hasText:'John'})
      .getByRole('button',{name: 'Say goodbye'});

    // const listitems = page.getByRole("listitems")
    // const nameJohn = listitems.filter({hasText:'John'})
    // const button = nameJohn.getByRole('button',{name : 'Say goodbye'})

    await expect (goodByeButton).toBeVisible()
    await expect(goodByeButton).toHaveText('Say goodbye')
})

// .and() method
test("Find Subscribe button using multiple conditions",async({page}) =>
{
    await page.goto("https://sdetqa.vercel.app/filters_practice.html")
    const subscribeButton = page.getByRole("button").and(page.getByTitle('Subscribe',{exact:true}))
    console.log(await subscribeButton.count())

    await expect(subscribeButton.first()).toBeVisible()
    await expect(subscribeButton.last()).toContainText('Subscribe')
    await expect(subscribeButton).toHaveCount(2)
})

test("Find detail buttons for done tasks",async({page}) =>
{
    await page.goto("https://sdetqa.vercel.app/filters_practice.html")
    const deatilsButton =   page.getByRole("listitem")
      .filter({hasText:'done'})
      .getByRole('button',{name: 'details'});
    await expect(deatilsButton).toHaveCount(2)
})

test("Verify stock status counts",async({page}) =>
{
    await page.goto("https://sdetqa.vercel.app/filters_practice.html")
    const instockItems = page.getByRole("listitem")
        .filter({hasText:'In stock'});
    const outstockItems = page.getByRole("listitem")
        .filter({hasText:'Out of stock'})
    await expect(instockItems).toHaveCount(3)
    await expect(outstockItems).toHaveCount(2)
})

// add common test cases which runs at the start of every test
test.beforeEach(async({page})=>
{
    //1. open the page
    await page.goto("https://sdetqa.vercel.app/filters_practice.html")
    //2. verify you are on correct page by checking "🧪 Playwright · filter lab"
    const headingText = page.getByRole('heading',{name:'🧪 Playwright · filter lab'})
})

// common test cases are executed once before all tests
/* test.beforeAll(async({page})=>
{
    code
})
*/

// common test cases are executed once after all tests
/* test.afterAll(async({page})=>{
    code
})
*/

// add common test cases which runs at the last of every test
test.afterEach(async({page})=>
{
    page.close()
})

