import{test,expect} from  "@playwright/test";
test('Special Locator', async ({ page }) =>{

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    // 1. Check me out if you Love IceCreams!
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    expect(await page.getByLabel('Check me out if you Love IceCreams!').isChecked()).toBeTruthy();

    // 2. Employed
    await page.getByLabel('Employed').check();
    expect(await page.getByLabel('Employed').isChecked()).toBeTruthy();

    // 3. gender-female
    await page.getByLabel('Gender').selectOption('Female');

    await page.getByPlaceholder("Password").fill("123456");
    await page.getByRole('button',{name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!").isVisible();
    await page.getByRole("link",{name:"Shop"}).click();
    await page.waitForLoadState('networkidle');  // dynamic wait

    // 4. Click on Nokia Edge Add to cart button
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();



    
    //Pause and see the status
    await page.pause();
});