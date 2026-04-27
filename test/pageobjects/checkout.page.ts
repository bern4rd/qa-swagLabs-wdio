import { $, browser } from '@wdio/globals'

class CheckoutPage {
    // Checkout Information
    public get firstNameInput () {
        return $('~test-First Name');
    }

    public get lastNameInput () {
        return $('~test-Last Name');
    }

    public get postalCodeInput () {
        return $('~test-Zip/Postal Code');
    }

    public get continueBtn () {
        return $('~test-CONTINUE');
    }

    // Checkout Overview
    public get finishBtn () {
        return $('~test-FINISH');
    }

    // Checkout Complete
    public get completeHeader () {
        return $('~test-CHECKOUT: COMPLETE!');
    }

    public get backHomeBtn () {
        return $('~test-BACK HOME');
    }

    public async fillInformation (firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.waitForDisplayed();
        await this.firstNameInput.setValue(firstName);
        await this.lastNameInput.setValue(lastName);
        await this.postalCodeInput.setValue(postalCode);
        await this.continueBtn.click();
    }

    public async finishCheckout () {
        // Wait for overview screen and scroll to finish button
        await browser.pause(1000);
        
        // Scroll down using UIAutomator selector
        const finish = await this.finishBtn;
        try {
            await finish.scrollIntoView();
        } catch (e) {
            // Fallback scroll for Android
            await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollToEnd(1)');
        }
        
        await finish.waitForDisplayed();
        await finish.click();
    }

    public async goBackHome () {
        await this.backHomeBtn.waitForDisplayed();
        await this.backHomeBtn.click();
    }
}

export default new CheckoutPage();
