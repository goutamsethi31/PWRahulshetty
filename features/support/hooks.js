const { POManager } = require('../../pageobjects/POManager');      //
const playwright=require('@playwright/test');
const{Before,After,BeforeAll,AfterAll,BeforeStep,AfterStep,Status} =require('@cucumber/cucumber');
const { before } = require('node:test');

//This hook will run before each scenario
Before(async function(){
    this.browser=await playwright.chromium.launch({headless:false});
    this.context=await this.browser.newContext();
    this.page=await this.context.newPage();
    this.poManager=new POManager(this.page);

   
});

 //This hook will run before each step
 BeforeStep(async function(){
    console.log("Before each step");
 });

//This hook will run after each step
AfterStep(async function({result}){
    if(result.status===Status.FAILED){
        const screenshot=await this.page.screenshot({path:'screenshot.png'});
        
    }
});

//This hook will run after each scenario
After(async function(scenario){
    console.log("I am last to execute");
 } );