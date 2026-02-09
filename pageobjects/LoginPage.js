class LoginPage {
    constructor(page) {
        this.page = page;
        this.userName = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.signInButton = page.locator('#login');
        this.page.waitForLoadState("networkidle");  //wait for page to load completely
         
    }

    async goTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
        
    }
    async validLogin(username, password) {
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInButton.click();
        await this.page.locator("div li").first().waitFor();  //wait for dashboard page to load
    }
}

module.exports = { LoginPage };