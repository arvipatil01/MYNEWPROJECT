const{test,expect}=require('@playwright/test')

test.use({viewport : {width:1200,height:1000}})

test('Home page',async ({page}) =>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    const pageTital = await page.title()
    console.log("Home page title is :", pageTital)

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveTitle("OrangeHRM")

    const pageurl =await page.url()
    console.log('Page URL : ', pageurl)

    await page.waitForTimeout(3000)

    await page.close();
})

//    Test 2


test.only('Facebook home page',async ({page}) => {

await page.goto("https://www.facebook.com/")

console.log('Page Title is : ' ,await page.title())
console.log('Page URL is :',await page.url())

await expect(page).toHaveTitle("Facebook")
await expect(page).toHaveURL("https://www.facebook.com/")

await page.close()
})