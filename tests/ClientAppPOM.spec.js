import { test, expect } from "@playwright/test";
//import { POManager } from "../pageobjects/POManager";
const { POManager } = require("../pageobjects/POManager");
//Json-->string--->js object
//import testData from "../utils/placeorderTestData.json";
const dataset=JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));
for(const data of dataset)
{
test(`Client App Login for ${data.productName}`, async ({ page }) => {

    const poManager=new POManager(page);   //Create object of POManager class
    
    const products = page.locator(".card-body");   //products will be array of all products

    //create object of login page class
    const loginpage = poManager.getLoginPage();
    await loginpage.goTo();
    await loginpage.validLogin(data.username, data.password);

    //create object of dashboard page class
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

//create object of cart page class
       const cartPage = poManager.getCartPage();
       await cartPage.VerifyProductIsDisplayed(data.productName);
       await cartPage.Checkout();
   
       const ordersReviewPage = poManager.getOrdersReviewPage();
       await ordersReviewPage.searchCountryAndSelect("ind","India");
       const orderId = await ordersReviewPage.SubmitAndGetOrderId();
      console.log(orderId);
     
      await dashboardPage.navigateToOrders();
      const ordersHistoryPage = poManager.getOrdersHistoryPage();
      await ordersHistoryPage.searchOrderAndSelect(orderId);
      expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


});
}