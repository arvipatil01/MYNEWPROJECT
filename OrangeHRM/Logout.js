class Logout {

    constructor(page)
    {
         this.page =page
         this.clickonimage="//p[@class='oxd-userdropdown-name']"
         this.logoutpage ="//a[normalize-space()='Logout']"
    }

    async Signout()
    {
         await this.page.click(this.clickonimage)
         await this.page.click(this.logoutpage)
    }
}
module.exports=Logout;