import { expect, browser, $ } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page';
import HomePage from '../pageobjects/home.page';

describe('Geolocation Functionality', () => {
    before(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('TC-Geolocation-01: should navigate to Geo Location and set location', async () => {
        // Open Menu and select Geo Location
        await HomePage.openMenu();
        const geoLocationMenu = await $('~test-GEO LOCATION');
        await geoLocationMenu.click();
        
        // Use Appium command to set Geo Location
        await browser.setGeoLocation({
            latitude: -23.5505,
            longitude: -46.6333,
            altitude: 760
        });
        
        // Wait for some text that indicates location is loaded or coordinates are shown
        // The app might show latitude/longitude text
        const latText = await $('~test-latitude');
        await expect(latText).toBeDisplayed();
    });
});
