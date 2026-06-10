class Pim {

     constructor(page)
     {
         this.page=page
         this.PimOption ="ul li a span"
         this.opt = "//span[text()='PIM']"
     }

     async Gotopimpage(List)
     {
        const options=await this.page.$$("ul li a span")

         for(const option of options)
         {
            if(List===this.page.locator(this.PimOption).textContent())
        {
             await options.click()
             break
        }
         }
        await this.page.locator(this.opt).click()
     }
}

module.exports=Pim;


