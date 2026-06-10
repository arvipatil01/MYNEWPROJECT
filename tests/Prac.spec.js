const{test ,expect, chromium} =require('@playwright/test')

test('Prac1',async() =>{

  const browser =   await chromium.launch()
  const context = await browser.newContext()
  const page = await context.newPage()

   await page.goto("https://testautomationpractice.blogspot.com/")
   await page.fill("#name","Arvind patil")
   await page.check("#male")
   const days = [
                      "//input[@id='monday' and @type='checkbox']",
                      "//input[@id='friday' and @type='checkbox']",
                      "//input[@id='tuesday' and @type='checkbox']"
                ]
    for(const day of days)
    {
         await page.locator(day).check()
    }

    const option = await page.$$("#country options")
    for(const options of option)
    {
        const list =  await options.textContent()
        if(list.includes('India'))
        {
            await page.locator("#country").selectOption({label:list.trim()})
            break;
        }
    }

    await page.locator("#colors").selectOption(['Red','Blue','Green'])

    await page.locator("#datepicker").click()

    const year ="2027"
    const month = "May"
    const date = "9"

    while(true)
    {
       const selyear =    await page.locator(".ui-datepicker-year").textContent()
       const selmonth =   await page.locator(".ui-datepicker-month").textContent()

       if(year==selyear && month==selmonth)
       {
          break;
       }

       await page.locator("//span[text()='Next'] ").click()
    }
    
    await page.locator(`//a[@class='ui-state-default'][text()='${date}']`).click()

    /*
      const lists = await page.$$(".ui-state-default")
      
     for(const list of lists)
     {
        const value =  await list.textContent()
        if(value.includes('9'))
        {
             await list.click()
             break;
        }
     }
      */
    await page.waitForTimeout(2000)

    await page.locator("#txtDate").click()
    await page.locator(".ui-datepicker-month").selectOption("Jun")
    await page.locator(".ui-datepicker-year").selectOption("2027")
    const lists = await page.$$(".ui-state-default")
      
     for(const list of lists)
     {
        const value =  await list.textContent()
        if(value.includes('21'))
        {
             await list.click()
             break;
        }
     }
      await page.waitForTimeout(5000)
})