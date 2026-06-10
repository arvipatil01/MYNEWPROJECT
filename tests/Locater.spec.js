const{test,expect}=require('@playwright/test')

test("Locators",async ({page}) => {

    await page.goto("https://demoblaze.com/")

    console.log("The title is : ", await page.title())
    await expect(page).toHaveTitle("STORE")

    console.log("===============================")

    const Login = await page.locator("id=login2")
    await expect(Login).toBeVisible()

    await page.waitForSelector("//div[@id='tbodyid']//div//h4//a")

    console.log("**** Page 1 *****")

    const prodlist = await page.$$("//div[@id='tbodyid']//div//h4//a")

     
    for(const prodlists of prodlist)
    {
         const list =await prodlists.textContent()
         console.log(list)
    }

    await page.click("button[id='next2']")


      await page.waitForTimeout(6000)
    console.log("**** Page 2 *****")

      const prodlistt = await page.$$("//div[@id='tbodyid']//div//h4//a")

     
    for(const prodlistts of prodlistt)
    {
         const lists =await prodlistts.textContent()
         console.log(lists)
    }

     await page.waitForTimeout(7000)
       await page.close()
})