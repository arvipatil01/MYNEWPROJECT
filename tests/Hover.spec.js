const { test,expect } = require("@playwright/test")


/*
test.skip('mouse hover',async ({page}) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill('Admin')
    await page.getByPlaceholder("Password").fill('admin123')
    await page.locator("//button[@type='submit']").click()

    //await page.locator("//ul//li//span[text()='Admin']").click()
    await page.getByText('Admin').click()

    await page.locator("(//li//span[@class='oxd-topbar-body-nav-tab-item'])[2]").click()

    //await page.locator("//ul/li/a[text()='Employment Status']").hover()
    await page.getByText('Employment Status').hover()
    //await page.locator("//ul/li/a[text()='Employment Status']").click({button : 'left'})
    await page.getByText('Employment Status').click({button : 'left'})

    await page.getByAltText('profile picture').click()
    await page.locator("//ul/li/a[text()='Logout']").click({button : 'left'})

    await page.waitForTimeout(5000)
})
*/


test('Test2',async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

   const pointme =  await page.locator("//button[@class='dropbtn']")
   const laptop =  await page.locator("//div[@class='dropdown-content']/a[2]")

   
   await pointme.hover()
   await page.waitForTimeout(2000)
   await laptop.hover()

   await page.waitForTimeout(3000)
   
})

