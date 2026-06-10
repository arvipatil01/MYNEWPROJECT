const{test,expect}=require('@playwright/test')

test('Bootstrap drop down',async ({page}) => {

    await page.goto('https://www.jquery-az.com/?s=bootstrap')

    await page.locator('#menu-item-7091').click()

    const options = await page.$$('ul> li a')

    for(const option of options)
    {
        const value = await option.textContent()
        console.log(value)

        if(value.includes('Bootstrap 4'))
        {
            await option.click()
            break;
        }
    }

    await page.waitForTimeout(3000)
})