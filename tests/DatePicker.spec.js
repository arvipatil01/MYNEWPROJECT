const{test,expect}=require('@playwright/test')

test('Date Picker',async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#datepicker").click()

    const year = "2025";
    const month = "March";
    const date = "21";

    while(true)
    {
        const selyear =  await page.locator(".ui-datepicker-year").textContent()
        const selmonth = await page.locator(".ui-datepicker-month").textContent()

        if(selyear==year && selmonth==month)
        {
            break;
        }

        await page.locator('[title="Prev"]').click()
    }
    
     await page.locator(`//a[@class='ui-state-default'][text()='${date}']`).click()
    /*
     const seldate =await page.$$(".ui-state-default")

     for(const dt of seldate)
     {
          if(await dt.textContent()==date)
          {
            await dt.click()
            break;
          }
     }
          */

    
     await page.waitForTimeout(3000)
})

test.only("Date picker 2",async ({page}) => {

      await page.goto("https://testautomationpractice.blogspot.com/")

      await page.locator("#txtDate").click()

      await page.selectOption(".ui-datepicker-month" ,{value : "5"})
      await page.selectOption(".ui-datepicker-year" ,{value : "2025"})

      await page.locator("//a[@class='ui-state-default'][text()='21']").click()
      await page.waitForTimeout(3000)
})