const{test,expect}=require('@playwright/test')

test('Simple Alert',async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog',async dia =>{
        expect(dia.type()).toContain('alert');
        expect(dia.message()).toContain('I am an alert box!')
        await dia.accept()
    })
    await page.locator("#alertBtn").click()
    await page.waitForTimeout(5000)
})

test('confirmation Alert',async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog', async condia => {
        expect(condia.type()).toContain('confirm')
        expect(condia.message()).toContain('Press a button!')
        await condia.accept()
    })
    await page.locator("#confirmBtn").click()
    await expect(await page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')
    await page.waitForTimeout(5000)
})

test('Prompt Alert',async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog', async prodia => {
        expect(prodia.type()).toContain('prompt')
        expect(prodia.message()).toContain('Please enter your name:')
        expect(prodia.defaultValue()).toContain('Harry Potter')
        await prodia.accept('Arvind')
    })
    await page.locator("#promptBtn").click()
    await expect(await page.locator("//p[@id='demo']")).toHaveText("Hello Arvind! How are you today?")
    await page.waitForTimeout(5000)
})