const{test,expect}=require('@playwright/test')

test.use({viewport :{width:1200,height:1000}})

test('You Tube auto suggestion',async ({page}) => {

    await page.goto("https://www.youtube.com/")

    await page.getByPlaceholder("Search").fill("Hanuman Chalisa");

    await page.waitForSelector("//div[contains(@class,'ytSuggestionComponentLargerSuggestion')]");

   const sugg = await page.$$("//div[contains(@class,'ytSuggestionComponentLargerSuggestion')]");

   for(const option of sugg)
   {
     const value=await option.textContent()
     //console.log(value)
     if(value.includes('hanuman chalisa full'))
     {
        await option.click();
        break;
     }
   }

   await page.waitForSelector("//div//ytd-video-renderer[@class='style-scope ytd-item-section-renderer']")

   const HC =await page.$$("//div//ytd-video-renderer[@class='style-scope ytd-item-section-renderer']")
 
for(const opt of HC)
{
   const li =  await opt.textContent()
   //console.log(li)
   if(li.includes('हनुमान चालीसा उपशीर्षक के साथ [पूरा गीत] गुलशन कुमार, हरिहरन - श्री हनुमान चालीसा'))
   {
     await opt.click();
     break;
   }
}


  await page.waitForTimeout(2000)
})


test.only('Red bus',async ({page}) => {

         await page.goto("https://www.redbus.in/")

         await page.locator("#srcinput").fill('Pune')

         await page.waitForSelector("//div[@role='option']")

         const options = await page.$$("//div[@role='option']")

         for(const option of options)
         {
              const value=await option.textContent()
              console.log(value)
              if(value.includes('Wakad, Pune'))
              {
                 await option.click()
                 break;
              }
         }

         await page.waitForTimeout(10000)
})


test('test1',async ({page}) => {

   await page.goto('https://www.google.com/')

   await page.fill("#APjFqb","MS Dhoni")

   await page.waitForSelector("//div[@role='presentation']/span[b]")

   const options = await page.$$("//div[@role='presentation']/span[b]")

   for(const opt of options)
   {
       const value = await opt.textContent()
       //console.log(value)
       if(value.includes('ms dhoni wallpaper'))
       {
          await opt.click();
          break;
       }
   }
   await page.waitForTimeout(3000)
})