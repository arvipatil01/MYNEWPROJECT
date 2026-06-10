import { test, expect } from "@playwright/test";


test('Error msg', async ({ page }) => {
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

     console.log(await page.viewportSize().width)
     console.log(await page.viewportSize().height)
    await page.getByPlaceholder("Username").fill("admin"); 
    await page.getByPlaceholder("Password").fill("123456");
    await page.screenshot({path: 'C:\Users\DELL\OneDrive\Desktop\MyNewProject\Uploads/screenshot3.png'})
    await page.locator("//button[@type='submit']").click();


    const error = await page.locator("//p[contains(@class,'oxd-alert-content-text')]").textContent()
    console.log("Error msg is "+ error)
  
     await expect(error==="Invalid credentials").toBeTruthy() 
    

});


