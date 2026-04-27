import { expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page';
import HomePage from '../pageobjects/home.page';
import CartPage from '../pageobjects/cart.page';
import CheckoutPage from '../pageobjects/checkout.page';

describe('Checkout Workflow', () => {
    before(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('TC-Checkout-01: should complete the checkout process successfully', async () => {
        // Step 1: Add product to cart
        await HomePage.addItemToCart(0);
        await HomePage.goToCart();
        
        // Step 2: Proceed to Checkout
        await CartPage.proceedToCheckout();
        
        // Step 3: Fill Information
        await CheckoutPage.fillInformation('Joao', 'Silva', '12345-678');
        
        // Step 4: Finish Overview
        // Swag Labs app overview might need scrolling or direct finish click
        await CheckoutPage.finishCheckout();
        
        // Step 5: Verify Completion
        await expect(CheckoutPage.completeHeader).toBeDisplayed();
        
        // Step 6: Back to home
        await CheckoutPage.goBackHome();
        await expect(HomePage.inventoryContainer).toBeDisplayed();
    });
});
