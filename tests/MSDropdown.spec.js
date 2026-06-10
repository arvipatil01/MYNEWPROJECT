const{test,expect}=require('@playwright/test')

test('Multi select drop down', async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#colors").selectOption(['Red','Blue','Green'])


     const options = await page.locator("#colors option")
     await expect(options).toHaveCount(7)


     const list = await page.$$("#colors option")
     console.log("number of options:", list.length)


    await page.waitForTimeout(2000)
    await page.close()
})


test.only("Animal",async ({page})=> {

    await page.goto("https://testautomationpractice.blogspot.com/")

    // await page.locator("#animals").selectOption(['Dog','Deer','Cat'])

    // await page.waitForTimeout(3000)
    // await page.locator("#animals").selectOption(['Lion','Rabbit','Zebra'])

    const options = await page.$$("#animals option")
    
    for(const option of options)
    {
        const value =await option.textContent()
        console.log(value)
        if(value.includes('Lion'))
        {
            await page.selectOption("#animals", { label: value.trim() })
            break;
        }
    }

    await page.waitForTimeout(2000)
   
})