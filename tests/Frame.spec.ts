/*
Frame - an html element that allows one web page to be embedded into another web page.
frame, iframe
frameset - it is a collection of multiple frames
1. page.frame(locator) // not having auto wait - not returning promise (means you can skip adding await)
2. page.frameLocator(Locator) // autowait - (dont write await - await is not needed as it is special
case handle by playwright )
3. page.frames() //returns all the frames available on page
*/
import {test,expect} from "@playwright/test"
test("FrameSet",async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const totalFrames = page.frames()
    console.log(totalFrames.length)
    page.waitForTimeout(5000)
})