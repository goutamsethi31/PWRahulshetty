import { test, expect, request } from "@playwright/test";
const { APIUtils } = require("../utils/APIutils");
//API login payload 
const loginPayload = { userEmail: "goutamsethi9583@gmail.com", userPassword: "12345" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
let response;
test.beforeAll(async () => {
    const apiContext = await request.newContext();
   const apiUtils= new APIUtils(apiContext,loginPayload);
   response = await apiUtils.createOrder(orderPayload);

});



test('Place the Order', async ({ page }) => {

  
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);    //setting token in local storage before loading the application
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();


});