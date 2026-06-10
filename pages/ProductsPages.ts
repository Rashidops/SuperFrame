import { Page } from '@playwright/test';
import { ProductsPageLocators } from '../locators/ProductsPage.locators';

export class ProductsPages {
    constructor(private page: Page) { }

    async logout() {
        await this.page.click(ProductsPageLocators.settingIcon);
        await this.page.click(ProductsPageLocators.logoutButton);
    }

    async openAboutPage() {
        await this.page.click(ProductsPageLocators.settingIcon);
        await this.page.click(ProductsPageLocators.abouLink);
    }

    async validateProductsDetailsDiaplay() {
        const names = await this.page.locator(ProductsPageLocators.productName).allTextContents();
        const descriptions = await this.page.locator(ProductsPageLocators.prodcutDescription).allTextContents();
        const productPrices = await this.page.locator(ProductsPageLocators.productPrice).allTextContents();
        const buttonsCount = await this.page.locator(ProductsPageLocators.addToCartButtons).count();

        if (names.length === 0) {
            throw new Error("Product names are not displayed");
        }
        if (names.length !== descriptions.length || names.length !== productPrices.length || names.length !== buttonsCount)
            throw new Error("Mismatch in the number of product details displayed");
    }

    async addFirstProductToCart() {
        await this.page.locator(ProductsPageLocators.addToCartButtons).first().click();
    }

    async addAllProductsToCart() {
        const count = await this.page.locator(ProductsPageLocators.addToCartButtons).count();
        for (let i = 0; i < count; i++) {
            await this.page.locator(ProductsPageLocators.addToCartButtons).first().click();
        }
    }

    async addSpecificProductsToCart(productNames: string[]) {
        const addProducts = this.page.locator(ProductsPageLocators.productName);
        const count = await addProducts.count();
        for (let i = 0; i < count; i++) {
            const name = await addProducts.nth(i).textContent();
            if (name && productNames.includes(name.trim())) {
                await this.page.locator(ProductsPageLocators.addToCartButtons).first().click();
            }
        }
    }

    async filterByNameAtoZ() {
        await this.page.selectOption(ProductsPageLocators.filterDropdown, ProductsPageLocators.filternameAtoZ);
    }

    async filterByNameZtoA() {
        await this.page.selectOption(ProductsPageLocators.filterDropdown, ProductsPageLocators.filternameZtoA);
    }

    async filterByNamePriceLowToHigh() {
        await this.page.selectOption(ProductsPageLocators.filterDropdown, ProductsPageLocators.filterPriceLowToHigh);
    }

    async filterByNamePriceHighToLow() {
        await this.page.selectOption(ProductsPageLocators.filterDropdown, ProductsPageLocators.filterPriceHighToLow);
    }

    async getProductNames() {
        return await this.page.locator(ProductsPageLocators.productName).allTextContents();
    }

    async getProductPrices() {
        const price = await this.page.locator(ProductsPageLocators.productPrice).allTextContents();
        return price.map(price => parseFloat(price.replace('$', '')));
    }

    async clickoncartLink() {
        await this.page.locator(ProductsPageLocators.cartLink).click();
    }

    async getFirstProductDetails() {
        const name = await this.page.locator(ProductsPageLocators.productName).first().textContent();
        const description = await this.page.locator(ProductsPageLocators.prodcutDescription).first().textContent();
        const price = await this.page.locator(ProductsPageLocators.productPrice).first().textContent();
        return {
            name: name?.trim() ?? '',
            description: description?.trim() ?? '',
            price: price !== null ? parseFloat(price.replace('$', '')) : 0
        };
    }

    async getAllProductsDetails() {
        const allnames = await this.page.locator(ProductsPageLocators.productName).allTextContents();
        const alldescription = await this.page.locator(ProductsPageLocators.prodcutDescription).allTextContents(); // ✅ removed .first()
        const allprices = await this.page.locator(ProductsPageLocators.productPrice).allTextContents(); // ✅ removed .first()

        return allnames.map((name, index) => ({
            name: name.trim(),
            description: alldescription[index].trim(),
            price: parseFloat(allprices[index].replace('$', '')) // ✅ convert to number
        }));
    }

    async getSpecificProductsDetails(productNames: string[]) {
        const allnames = await this.page.locator(ProductsPageLocators.productName).allTextContents();
        const alldescription = await this.page.locator(ProductsPageLocators.prodcutDescription).allTextContents(); // ✅ removed .first()
        const allprices = await this.page.locator(ProductsPageLocators.productPrice).allTextContents(); // ✅ removed .first()

        const allProducts = allnames.map((name, index) => ({
            name: name.trim(),
            description: alldescription[index].trim(),
            price: parseFloat(allprices[index].replace('$', '')) // ✅ convert to number
        }));
        return allProducts.filter(product => productNames.includes(product.name));
    }
}