const{test,expect ,chromium}=require('@playwright/test')
const HomePage =require('../Amazon/Homepage')
const DeleteProduct = require('../Amazon/DeleteProduct')
const SelectOption =require('../Amazon/Select')

test('Amazon Test',async ({page}) => {

    // const browser = await chromium.launch()
    // const context = await browser.newContext()
    // const page = await context.newPage()

       const homepage =new HomePage(page)
       await homepage.goto()
       await homepage.SearchProduct("Samsung S23 Ultra")
       await homepage.ClickonProduct()
       await homepage.Addtocart()


       const dltpro = new DeleteProduct(page)
       await dltpro.DeleteSelectedProduct()
       await dltpro.verifytext()

       const selopt =new SelectOption(page)
       await selopt.SelectdropdownOption("Velveteen Rabbit")

       await page.waitForTimeout(5000)
})