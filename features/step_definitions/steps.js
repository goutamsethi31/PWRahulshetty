const { Then, When, Given } = require('@cucumber/cucumber');
//const {poManager} =require ('../../pageObjects/poManager.js');  //importing poManager class
const { POManager } = require('../../pageobjects/POManager');      //
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');
const { TIMEOUT } = require('node:dns');


Given('a login to Ecommerce application with {string} and password {string}', { timeout: 100 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    const products = this.page.locator(".card-body");
    const loginpage = this.poManager.getLoginPage();
    await loginpage.goTo();
    await loginpage.validLogin(username, password);
});

When('Add {string} to cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
});


Then('Verify {string} is displayed in the cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});

When('Enter valid details and place the Order', async function () {
    // Write code here that turns the phrase above into concrete actions
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});

Then('Verify order in the present in the OrderHistory', async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});


// Error validation steps For testing Tag
//npx cucumber-js features/ErrorValidations.feature --exit    (To run the particular feature file)
//npx cucumber-js --tags "@Validation"  --exit   (To run only taging scenarios)


Given('a login to Ecommerce2 application with {string} and password {string}', { timeout: 100 * 1000 }, async function (username, password) {
    const userName=this.page.locator('#username');
   const Password=this.page.locator('#password');
    const signInBtn=this.page.locator('#signInBtn');
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await userName.fill(username);
    await Password.fill(password);
    await signInBtn.click();
});

Then('Verify Error message is displayed', async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    expect (await this.page.locator("[style*='block']")).toContainText("Incorrect");
});

//npx cucumber-js features/Ecommerce.feature --parallel 2 --exit  (To run in parallel mode)
