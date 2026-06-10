const { test, expect } = require('@playwright/test')
const LoginPage = require('../OrangeHRM/LoginPage')
const Pim =require('../OrangeHRM/Pim')
const Dropdown = require('../OrangeHRM/Dropdown')
const Logout =require('../OrangeHRM/Logout')

test('Prac', async ({page}) => {

    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    
    const login =  new LoginPage(page)
    await login.LoginToApplication("Admin","admin123")

    const pimpage = new Pim(page)
    await pimpage.Gotopimpage()

    const dropdown = new Dropdown(page)
    await dropdown.Selectdropdown()

    const logout = new Logout(page)
    await logout.Signout()

  
})










