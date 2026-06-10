const{test,expect}=require('@playwright/test')

test("Check box",async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#male").check()
   // await page.check("#male")

    await expect(await page.locator("#male")).toBeChecked()
    await expect(await page.locator("#male").isChecked()).toBeTruthy();
    

    await expect(await page.locator("#female").isChecked()).toBeFalsy();

    await page.waitForTimeout(3000)

    await page.close()
})


test('Select checkbox',async ({page})=> {

    await page.goto("https://testautomationpractice.blogspot.com/")

    //Single checkbox

    /*
    await page.locator("//input[@type='checkbox' and @id='sunday']").check()
    // await page.check("//input[@type='checkbox' and @id='sunday']")

     expect.soft(await page.locator("//input[@type='checkbox' and @id='sunday']")).toBeChecked();
     expect.soft(await page.locator("//input[@type='checkbox' and @id='sunday']").isChecked()).toBeTruthy()
     expect.soft(await page.locator("//input[@type='checkbox' and @id='monday']").isChecked()).toBeFalsy()

    await page.waitForTimeout(4000)
   */

      //Select multiple checkbox

      const checkboxlocators = [
                                   "//input[@type='checkbox' and @id='sunday']",
                                   "//input[@type='checkbox' and @id='tuesday']",
                                   "//input[@type='checkbox' and @id='friday']"
                               ]

       for(const locator of checkboxlocators)
       {
           await page.locator(locator).check()
       }

       await page.screenshot({path : "checkboxscreenshot.png"})

       await page.waitForTimeout(5000)

       for(const locator of checkboxlocators)
       {  
           if(await page.locator(locator).isChecked())
           await page.locator(locator).uncheck()
       }

        await page.waitForTimeout(5000)
       await page.close()

})

test.only('Freelance',async ({page})=> {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")

     //Single checkbox
     /*
       await page.locator("//div//label[text()='SQL']").check()
       await page.waitForTimeout(3000)
      */

     // Multiple checkbox 

     const multiplecheckbox = [
                                    "//div//label[text()='SQL']",
                                    "//div//label[text()='AWS']",
                                    "//div//label[text()='PHP']",
                                    "//div//label[text()='test']"
                               ]
     
     for(const locator of multiplecheckbox)
     {
         await page.locator(locator).check()
     }
      await page.screenshot({path : "Screen1.png"})
     await page.waitForTimeout(4000)

     for(const locator of multiplecheckbox)
     {  
         if(await page.locator(locator).isChecked())
         await page.locator(locator).uncheck()
     }
       await page.screenshot({path : "Screen2.png"})
     await page.waitForTimeout(4000)

    
     await page.close()
})