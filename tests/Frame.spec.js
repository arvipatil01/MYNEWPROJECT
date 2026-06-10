const{test,expect}=require('@playwright/test')

test('FrameHandle',async ({page}) => {

  await page.goto("https://ui.vision/demo/webtest/frames/")

  const allframes = await page.frames()
  console.log("Number of frames on page:",allframes.length)

  // const frame1 = await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_1.html'})
  // await frame1.locator("//input[@name='mytext1']").fill("Welcome to frame 1")

  // const frame2 = await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_2.html'})
  // await frame2.locator("//input[@name='mytext2']").fill("Welcome to frame 2")

  const frame3 = await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_3.html'})
  await frame3.locator("//input[@name='mytext3']").fill("Welcome to frame 3")

  // const frame4 = await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_4.html'})
  // await frame4.locator("//input[@name='mytext4']").fill("Welcome to frame 4")

  const child = await frame3.childFrames()
  await child[0].locator("//span[text()='I am a human']").click()
  await child[0].locator("//span[text()='Form Autofilling']").click()
  await child[0].locator("//span[text()='Choose']").click()
  await child[0].locator("(//span[text()='Yes'])[2]").click()
  await child[0].locator("//span[text()='Next']").click()
  
  await page.waitForTimeout(1000)

  await child[0].locator("//input[@type='text']").first().fill("Manual testing")
  await child[0].locator("textarea[aria-label='Your answer']").fill("Automation Testing")
  await child[0].locator("//span[text()='Submit']").click()
  await page.waitForTimeout(2000)
  await expect(await child[0].locator("//div[@class='vHW8K']")).toHaveText('Thank you for testing the UI.Vision RPA software! As this is just a test form, all submitted data is automatically deleted.')
  await page.waitForTimeout(3000)
})


