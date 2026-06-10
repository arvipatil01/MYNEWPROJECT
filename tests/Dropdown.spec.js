const {test,expect}=require('@playwright/test')

test('dropdown test',async ({page}) => {

    await page.goto("https://www.freelancer.in/jobs/test-automation") 

    await page.locator("#fixed-min").fill("10000")
    await page.locator("#fixed-max").fill("20000")

    await page.locator("#hourly-duration").selectOption({value:"2"})
    await page.waitForTimeout(3000)

    await page.locator("(//label[@class='Checkbox-label'])[5]").click()
    await page.locator("(//label[@class='Checkbox-label'])[8]").click()
    await page.waitForTimeout(3000)
    
})

test.only("Drop down 2",async ({page}) =>{

    await page.goto("https://testautomationpractice.blogspot.com/")

     //await page.selectOption("#country",{value :'canada'})
     //await page.selectOption('#country','germany')
     //await page.selectOption("#country",{label:'Japan'})
     //await page.selectOption("#country",{index :9})


     
   //   const options =await page.locator('#country option')
   //   await expect(options).toHaveCount(10)

   //   const options = await page.$$('#country option')
   //   //console.log("Number of countries are :",options.length)
   //   await expect(options.length).toBe(10)


      // const options = await page.locator('#country').textContent()
      // console.log(options) 


     
      const options = await page.$$('#country option')

      for(const option of options)
      {
         let value=  await option.textContent()
         console.log(value)
         if(value.includes('France'))
         {
             await page.selectOption("#country", {label : value.trim()} )
             break;
         }
      }
      

       /*
          const options = await page.$$('#country option')
         let status =false;
          for(const option of options)
          {
             const value = await option.textContent()
             if(value.includes('France'))
             {
                status =true;
                break;
             }
          }
          expect(status).toBeTruthy()
*/
     await page.waitForTimeout(5000)
   
})