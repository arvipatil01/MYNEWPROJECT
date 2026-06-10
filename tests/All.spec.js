const{test,expect,chromium}=require('@playwright/test')

test.skip('Login',async({browser})=>{

    const context =   await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://demoblaze.com/index.html")
    await page.click("#login2")
    await page.fill("#loginusername","pavanol")
    await page.fill("#loginpassword","test@123")
    await page.click("//button[normalize-space()='Log in']")

   
    await page.waitForTimeout(2000)

     await page.click("#logout2")
     await page.waitForTimeout(2000)
})

test.only('Multipage',async () => {

   const browser = await chromium.launch()
   const context =await browser.newContext()
   const page = await context.newPage()

   await page.goto("https://freelance-learn-automation.vercel.app/login")

   const [newPage] = await Promise.all([
                            context.waitForEvent('page'),
                            await page.locator("(//a[contains(@href,'youtube')])[1]").click()
                   ]);
    
    await newPage.locator("//input[@placeholder='Search']").fill("mukesh ambani house")

     await newPage.waitForSelector("//div[@role='presentation']/div[@role='option']")

    const list = await newPage.$$("//div[@role='presentation']/div[@role='option']")

    for(const lists of list)
    {
        const value = await lists.textContent()
       // console.log(value)
        if(value.includes('antilia'))
        {
            await lists.click()
            break;
        }
    }
    
    await newPage.waitForTimeout(2000)
    await newPage.close()

    await expect(page).toHaveURL('https://freelance-learn-automation.vercel.app/login')
    await page.waitForTimeout(5000)

    await page.goto("https://testautomationpractice.blogspot.com/")

    const days = [
                    "//input[@id='monday' and @type='checkbox']",
                    "//input[@id='wednesday' and @type='checkbox']",
                    "//input[@id='friday' and @type='checkbox']"
                 ]

         for(const day of days)
            {
                 await page.locator(day).click()
            }        

     await page.click("#male")       

     await page.locator("#country").click()

    const options = await page.$$("#country option")
    for(const option of options)
    {
        const list = await option.textContent()
        if(list.includes("India"))
        {
             await page.locator("#country").selectOption({label : list.trim()})
        }
    }

    await page.waitForTimeout(2000)

    await page.click("#datepicker")

    const year = "2027"
    const month = "May"
    const date = "9"

    while(true)
    {
       const selyear =  await page.locator(".ui-datepicker-year").textContent()
       const selmonth = await page.locator(".ui-datepicker-month").textContent()

        if(selmonth==month && selyear==year)
        {
            break;
        }
         await page.locator('[title="Next"]').click()
    }

   const dates =  await page.$$(".ui-state-default")
    
   for(const date of dates)
   {
       const value = await date.textContent()
       {
         if(value.includes('9'))
         {
             await date.click()
             break;
         }
       }
   }

   await page.waitForTimeout(1000)

   await page.locator("#promptBtn").click()

   page.on('dialog',async dialog =>{
       expect(dialog.type()).toContain('prompt')
       expect(dialog.message()).toContain('Please enter your name:')
       await dialog.accept('Arvind')
   })
          

   await page.locator("#draggable").hover()
   await page.mouse.down()
   await page.locator("#droppable").hover()
   await page.mouse.up()


   await page.waitForTimeout(1000)


   const table = await page.locator("#productTable")

   const colume =await table.locator("thead tr th")
   const rows = await table.locator("tbody tr")

    const rowmatch = rows.filter({
                 has : page.locator('td'),
                 hasText : 'Tablet'
    })
    await rowmatch.locator('input').click()
    await page.screenshot({path :"Screenshot/"+"Page_"+Date.now()+".png"})
    await page.waitForTimeout(3000)
})