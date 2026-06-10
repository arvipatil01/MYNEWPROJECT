import{test,expect,chromium} from '@playwright/test'

test('Multiwindows @reg',async() =>
{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page1 = await context.newPage()
    await page1.goto("https://www.amazon.com/")
    const promiseAll = context.waitForEvent('page')
    await page1.locator("//a[@class='a-size-base a-link-normal']").click()
    const newpage =  await promiseAll;
    await newpage.locator("#twotabsearchtextbox").fill("Samsung S23 ultra")
    await newpage.locator("#nav-search-submit-button").click()
    await browser.close()
})


test('Multipages @san',async() => {

    const browser= await chromium.launch()
    const context = await browser.newContext()
    const page1 =await context.newPage()
    await page1.goto("https://freelance-learn-automation.vercel.app/login")
    const promiseAll = context.waitForEvent('page')
    await page1.locator("(//a[contains(@href,'youtube.com')])[1]").click()
    const newPage =await promiseAll;
    await newPage.getByPlaceholder("Search").fill("RAJA SHIVAJI")
    await newPage.locator("//button[@title='Search']").click()
    await newPage.waitForTimeout(5000)
    await browser.close()
})

test.only('Test 3 @san' ,async () =>{

   const browser= await chromium.launch()
   const context = await browser.newContext()
   const page = await context.newPage()

   await page.goto("https://freelance-learn-automation.vercel.app/login")

   const [newpage] = await Promise.all([
                         context.waitForEvent('page'),
                          await page.locator("(//a[contains(@href,'youtube.com')])[1]").click()
    ])

   await newpage.getByPlaceholder("Search").fill("RAJA SHIVAJI");
   await newpage.locator("//button[@class='ytSearchboxComponentSearchButton']").click();
   await newpage.waitForTimeout(5000)
   await browser.close()
   })