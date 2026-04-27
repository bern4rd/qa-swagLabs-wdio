import LoginPage from '../pageobjects/login.page';
import HomePage from '../pageobjects/home.page';
import { expect } from '@wdio/globals';

describe('Login/Logout feature', () => {
    it('TC-Login-Logout-01: should login with valid credentials', async () => {
        // Open login page
        await LoginPage.open();

        // When user performs login
        await LoginPage.login('standard_user', 'secret_sauce');

        // Then the home page is open
        await expect(HomePage.inventoryContainer).toBeDisplayed();
    });

    it('TC-Login-Logout-02: should logout after login', async () => {
        // Ensure we're logged in from previous test
        await HomePage.openMenu();
        await HomePage.logout();
        // Back to login page, the submit button should be visible
        await expect(LoginPage.btnSubmit).toBeDisplayed();
    });
});
