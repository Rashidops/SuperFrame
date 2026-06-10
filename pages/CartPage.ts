import { Page } from '@playwright/test';
import { cartPageLocators } from '../locators/cartPageLocators';
import { CheckoutPage } from '../pages/CheckoutPage';

export class CartPage {
    constructor(private page: Page) { }

    async clickContinueShopping() {
        await this.page.locator(cartPageLocators.continueShoppingButton).click();
    }

    async getCartPageElements() {
        return {
            cartTitle: await this.page.locator(cartPageLocators.cartTitle),
            shpoingcart: await this.page.locator(cartPageLocators.continueShoppingButton),
            checkout: await this.page.locator(cartPageLocators.checkoutButton),
        }
    }

    async getCartProducts() {
        const name = await this.page.locator(cartPageLocators.productName).first().textContent();
        const description = await this.page.locator(cartPageLocators.productDescription).first().textContent();
        const price = await this.page.locator(cartPageLocators.productPrice).first().textContent();

        const product = {
            name: name?.trim() ?? '',
            description: description?.trim() ?? '',
            price: price ? parseFloat(price.replace('$', '')) : 0
        };

        console.log("✅ Cart Product:", product);
        return product;
    }

   
    async getAllCartProducts() {
        const names = await this.page.locator(cartPageLocators.productName).allTextContents();
        const descriptions = await this.page.locator(cartPageLocators.productDescription).allTextContents();
        const prices = await this.page.locator(cartPageLocators.productPrice).allTextContents();

        return names.map((name, index) => ({
            name: name.trim(),
            description: descriptions[index].trim(),
            price: parseFloat(prices[index].replace('$', ''))
        }));
    }
     async removeFirstProducts() {
        await this.page.locator(cartPageLocators.removeButton).click();
    }


     async clickChecckOutButton()
     {
            await this.page.locator(cartPageLocators.checkoutButton).click();
     }

}