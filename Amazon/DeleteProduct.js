const{expect}=require('@playwright/test')

class DeleteProduct {

    constructor(page)
    {
         this.page=page;
         this.clickoncartbutton = "(//span[normalize-space()='Cart'])[2]"
         this.deleteoption = "input[value='Delete']"
         this.verify = "//h3[normalize-space()='Your Amazon Cart is empty']"
    }

    async DeleteSelectedProduct()
    {
        await this.page.click(this.clickoncartbutton)
        await this.page.click(this.deleteoption)
    }

    async verifytext()
    {
        await expect(this.page.locator(this.verify)).toHaveText("Your Amazon Cart is empty")
    }
}
module.exports=DeleteProduct;