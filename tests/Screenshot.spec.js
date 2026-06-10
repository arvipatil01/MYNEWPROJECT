import{test,expect} from '@playwright/test'


test.skip('Homepage',async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.screenshot({path : "Screenshot/"+"Home_"+Date.now()+".png"})
})


test('fullpage',async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.screenshot({path : "Screenshot/"+"fullpage_"+Date.now()+".png",fullPage:true})
})

test.only('Element',async ({page}) => {

    await page.goto("https://www.amazon.in/")

    await page.locator("//a[@id='nav-logo-sprites']").screenshot({path :"Screenshot/"+"Amaozn_"+Date.now()+".png"})
    await page.waitForTimeout(2000)
   // await page.screenshot({path : "Screenshot/"+"fullpage_"+Date.now()+".png",fullPage:true})
})