const{test,expect}=require('@playwright/test')

test('Table',async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

   const table = await page.locator("#productTable")

   const rows = await table.locator("tbody tr")
   console.log('Number of rows : ',await rows.count())
   const column = await table.locator("thead tr th")
   console.log('Number of column : ',await column.count())
   await page.waitForTimeout(2000)


    await selectproduct(rows,page,'Laptop')
    await selectproduct(rows,page,'Smartwatch')
    
   const pages = await page.locator("//ul[@id='pagination']//li//a")

     for(let p=0;p<await pages.count();p++)
     {
                 if(p>0)
                 {
                   await pages.nth(p).click()
                 }
       for(let i=0;i<await rows.count();i++)
    {
         const row = rows.nth(i)
         const tds = row.locator('td')
        for(let j=0;j<await tds.count()-1;j++)
        {
           console.log(await tds.nth(j).textContent())
        }
    }
     }
      
    
 
})

async function selectproduct(rows,page,name)
{
    const rowmatch = rows.filter({
            has : page.locator('td'),
            hasText : name
    })

    await rowmatch.locator('input').click()
}