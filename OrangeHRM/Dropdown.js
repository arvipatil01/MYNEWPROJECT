class Dropdown {

    constructor(page)
    {
         this.page=page
         this.clickonarrow ="(//div[@class='oxd-select-text-input'])[3]"
         this.list = "//div[@role='listbox']/div/span"
         this.selectoption ="//span[normalize-space()='Chief Financial Officer']"
    }

    async Selectdropdown()
    {
        await this.page.locator(this.clickonarrow).click()
     
         await this.page.waitForTimeout(2000)
       /*
        const list = await this.page.$$(this.list)
        for(let lists of list)
        {
             const value = await lists.textContent()
             
        }
*/
        await this.page.click(this.selectoption)
    }
}
module.exports=Dropdown;
