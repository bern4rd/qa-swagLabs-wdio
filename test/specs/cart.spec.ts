import { expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page';
import HomePage from '../pageobjects/home.page';
import CartPage from '../pageobjects/cart.page';

describe('Cart Functionality', () => {
    before(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('TC-Cart-01: should add an item to the cart', async () => {
        await HomePage.addItemToCart(0);
        await HomePage.goToCart();
        
        const items = await CartPage.cartItems;
        await expect(items.length).toBeGreaterThan(0);
    });

    it('TC-Cart-02: should remove an item from the cart', async () => {
        await CartPage.removeItem(0);
        
        // Robust assertion that waits for element to disappear
        await expect(CartPage.cartItems).toBeElementsArrayOfSize(0);
        
        // Go back to Home for other tests
        await HomePage.openMenu();
        const allItems = await $('~test-ALL ITEMS');
        await allItems.waitForDisplayed();
        await allItems.click();
    });
});
