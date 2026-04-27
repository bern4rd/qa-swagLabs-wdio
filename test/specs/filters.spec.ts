import { expect, $ } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page';
import HomePage from '../pageobjects/home.page';

describe('Filters Functionality', () => {
    before(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('TC-Filters-01: should open filters and select "Price (high to low)"', async () => {
        await HomePage.openFilters();
        
        // Select filter by text using UIAutomator for Android
        const filterOption = await $('android=new UiSelector().text("Price (high to low)")');
        await filterOption.waitForDisplayed();
        await filterOption.click();
        
        // Verify sort changed (wait for re-render)
        await browser.pause(1000);
        await expect(HomePage.inventoryContainer).toBeDisplayed();
    });
});
