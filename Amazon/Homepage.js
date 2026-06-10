const path = require("path");

class HomePage {

    constructor(page)
    {
        this.page=page;
        this.searchproduct = "#twotabsearchtextbox"
        this.searchbutton = "#nav-search-submit-button"
        this.clickonproduct = "//span[text()='Galaxy S23 Ultra Series AI Phone, Unlocked Android Smartphone, 512GB Storage, 12GB RAM, 200MP Camera, Night Mode, Long Battery Life, S Pen, US Version, 2023, Green']"
        this.screenshot = "//img[@alt='SAMSUNG Galaxy S23 Ultra Series AI Phone, Unlocked Android Smartphone, 512GB Storage, 12GB RAM, 200MP Camera, Night Mode, Long Battery Life, S Pen, US Version, 2023, Green']"
        this.addtocart = "input[value='Add to cart']"
    }

    async goto()
    {
         await this.page.goto("https://www.amazon.com/")
    }

    async SearchProduct(Productname)
    {
          await this.page.click(this.searchproduct)
          await this.page.fill(this.searchproduct,Productname)
          await this.page.click(this.searchbutton)
    }

    async ClickonProduct()
    {
         await this.page.click(this.clickonproduct)
    }

    async Addtocart()
    {
         await this.page.locator(this.screenshot).screenshot({path : "Screenshot/"+"Amazon_"+Date.now()+".png"})
         await this.page.locator("input[value='Add to cart']").click()
    }
}
module.exports=HomePage;