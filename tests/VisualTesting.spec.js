import{test,expect} from  "@playwright/test";

test('Ui visual testing', async ({ page }) =>{
    await page.goto('https://google.com/')
    expect(await page.screenshot()).toMatchSnapshot('google-chromium-win32.png');

});