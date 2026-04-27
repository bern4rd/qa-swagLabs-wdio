import { $, $$ } from '@wdio/globals'

class HomePage {
    public get menu () {
        return $('~test-Menu');
    }

    public get cart () {
        return $('~test-Cart');
    }

    public get logoutBtn () {
        return $('~test-LOGOUT');
    }

    public get inventoryContainer () {
        return $('~test-PRODUCTS');
    }

    public get filterButton () {
        return $('~test-Modal Selector Button');
    }

    public get addToCartButtons () {
        return $$('~test-ADD TO CART');
    }

    public async openMenu () {
        await this.menu.waitForDisplayed();
        await this.menu.click();
    }

    public async logout () {
        await this.openMenu();
        await this.logoutBtn.waitForDisplayed();
        await this.logoutBtn.click();
    }

    public async addItemToCart (index: number = 0) {
        await this.inventoryContainer.waitForDisplayed();
        const buttons = await this.addToCartButtons;
        if (buttons.length === 0) {
             throw new Error('No add to cart buttons found');
        }
        await buttons[index].waitForDisplayed();
        await buttons[index].click();
        await browser.pause(1000); // Garante que o clique foi processado
    }

    public async goToCart () {
        await this.cart.waitForDisplayed();
        await this.cart.click();
    }

    public async openFilters () {
        await this.filterButton.waitForDisplayed();
        await this.filterButton.click();
    }
}

export default new HomePage();
