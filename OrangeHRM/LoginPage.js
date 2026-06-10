class LoginPage {


    constructor(page)
    {
        this.page =page
        this.username = "//input[@name='username']"
        this.password = "//input[@name='password']"
        this.loginbutton = "//button[@type='submit']"
    }

    async LoginToApplication(username,password)
    {
         await this.page.fill(this.username,username)
         await this.page.fill(this.password,password)
         await this.page.click(this.loginbutton)
    }
}

module.exports = LoginPage