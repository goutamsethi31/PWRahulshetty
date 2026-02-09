import{test,expect} from  "@playwright/test";
import { log } from "node:console";

test('first test', async ({ page }) =>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await page.locator('#username').fill('rahulshettyacademy');
   await page.locator('#password').fill('learning');
   await page.locator('#signInBtn').click();
  // await page.waitForTimeout(3000);           // static wait
   //await page.waitforloadstate('networkidle');     // dynamic wait
   await page.locator(".card-body a").first().waitFor();   // dynamic wait
   
    const titles= await page.locator(".card-body a").allTextContents();
    console.log(titles);

});

// Dropdown and radio button handling
test('Dropdown radio button', async ({ page }) =>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const dropdown= page.locator("select.form-control");
    await dropdown.selectOption('Consultant');
    await page.locator(".checkmark").last().click();
    await page.locator("#okayBtn").click();
   //Assertion
   await  expect(page.locator(".checkmark").last()).toBeChecked();
   console.log( await page.locator(".checkmark").last().isChecked());  //to print the status of checkbox

   await page.locator("#terms").click();
   expect(page.locator("#terms")).toBeChecked();

 const documentlink=page.locator("a[href*='documents-request']");
 await expect(documentlink).toHaveAttribute("class","blinkingText");
});


// Handling new child page
test.only('new child page', async ({ browser }) =>{
    const context= await browser.newContext();
    const Parentpage=  await context.newPage();
    await Parentpage.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentlink=Parentpage.locator("a[href*='documents-request']");
    const [childPage]=await Promise.all([context.waitForEvent('page'),documentlink.click()]); // it will wait for new page to open and click on link simultaneously
    const text=await childPage.locator(".im-para.red").textContent();
 //   console.log(text);
    const arraytext=text.split("@");
    const domain=arraytext[1].split(" ")[0];
    await Parentpage.locator('#username').fill(domain);
    console.log(await Parentpage.locator('#username').inputValue());  //Textcontent is not working for input value so we use inputvalue() bcz textcontent works for DOM elements
    await Parentpage.pause();

});
     
