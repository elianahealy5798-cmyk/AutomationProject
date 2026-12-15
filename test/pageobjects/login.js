import { browser,$ } from '@wdio/globals'
class LoginPage {
    get inputUsername () {
        return $('input[data-testid="login-username"]'); // 
    }

    get inputPassword () {
        return $('input[data-testid="login-password"]');
    }

    get btnSubmit () {
        return $('button[data-testid="login-submit"]');
    }

    get logoutLink () {
        return $('button[data-testid="menu-logout-button"]')
    }

    async login (username, password) {
        await browser.deleteAllCookies()
        await browser.maximizeWindow()
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
        
    }
    go () {
        return browser.url(`https://app.thecasework.com`)   
    }

    async logout() {
        await this.logoutLink.click();
    }
}

export default new LoginPage();
