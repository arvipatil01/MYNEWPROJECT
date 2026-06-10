class SelectOption {

     constructor(page)
     {
         this.page=page
         this.select = "#searchDropdownBox"
         this.searchproduct = "#twotabsearchtextbox"
         this.searchbutton = "#nav-search-submit-button"
     }

     async SelectdropdownOption(Bookname)
     {
          const options = await page.$$('#searchDropdownBox option')

      for(const option of options)
      {
         let value=  await option.textContent()
         console.log(value)
         if(value.includes("Books"))
         {
             await page.selectOption("#searchDropdownBox", {label : value.trim()} )
             break;
         }
      }

          await this.page.fill(this.searchproduct,Booknamename)
          await this.page.click(this.searchbutton)
     }
}

module.exports=SelectOption;