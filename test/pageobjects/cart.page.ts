import { $, $$ } from '@wdio/globals'

class CartPage {
    public get checkoutBtn () {
        return $('~test-CHECKOUT');
    }

    public get cartItems () {
        return $$('~test-Item');
    }

    public get removeBtns () {
        // In the cart screen, the button text is often "REMOVE"
        return $$('~test-REMOVE');
    }

    public async proceedToCheckout () {
        await browser.pause(2000); // Pausa extra para o CI
        await this.checkoutBtn.waitForDisplayed();
        await this.checkoutBtn.click();
    }

    public async removeItem (index: number = 0) {
        // Wait for elements to be present
        await browser.pause(1000); 
        const buttons = await this.removeBtns;
        if (buttons.length === 0) {
            // Fallback: try finding by text if Accessibility ID fails
            const removeByText = await $('android=new UiSelector().text("REMOVE")');
            if (await removeByText.isDisplayed()) {
                await removeByText.click();
                return;
            }
            throw new Error('No remove buttons found in cart');
        }
        await buttons[index].waitForDisplayed();
        await buttons[index].click();
    }
}

export default new CartPage();
