import { $ } from '@wdio/globals'

// Mobile App login page object (Appium)
class LoginPage {
    public get inputUsername () {
        return $('~test-Username');
    }

    public get inputPassword () {
        return $('~test-Password');
    }

    public get btnSubmit () {
        return $('~test-LOGIN');
    }

    public get errorMessage () {
        return $('~test-Error message');
    }

    public async login (username: string, password: string) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    // No-op for mobile app start; app is launched by Appium session
    public open () {
        return Promise.resolve();
    }
}

export default new LoginPage();
