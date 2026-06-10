import { test, expect,Page } from '@playwright/test';
import { BASE_URL, PASSWORD, USERNAME } from '../utils/envConfig';

import { ProductsPages } from '../pages/ProductsPages';
import { LoginPages } from '../pages/LoginPages';
import { LoginLocators } from '../locators/LoginLocators';
import { ProductsPageLocators } from '../locators/ProductsPage.locators';
import { productsToCart } from '../test-data/products';

test.describe('product page validation', () => {

    let loginPage: LoginPages
    let productsPage: ProductsPages

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPages(page);
        productsPage = new ProductsPages(page);

        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    })

    test("validate logout functionality", async ({ page }) => {
        await productsPage.logout();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator(LoginLocators.loginButton)).toBeVisible();

    })


    test("validate aboout page naivigate back", async ({ page }) => {

        await productsPage.openAboutPage();
        // await expect(page.locator(ProductsPageLocators.requestDemoButton)).toBeVisible();
        // await expect(page.locator(ProductsPageLocators.tryiFreeButton)).toBeVisible();
        await page.goBack();
        await expect(page.locator(ProductsPageLocators.settingIcon)).toBeVisible();
    })


    test("validate products Page", async ({ page }) => {

        await productsPage.validateProductsDetailsDiaplay();
        await productsPage.addFirstProductToCart();
        await productsPage.addAllProductsToCart();

    })


    test("validate specific products to cart", async ({ page }) => {

        await productsPage.addSpecificProductsToCart(productsToCart);
      
    })


    test('Filter by Name A to Z', async ({ }) => {

        await productsPage.filterByNameAtoZ();
         const names =  await productsPage.getProductNames();
        const sorted = [...names].sort();
        expect(names).toEqual(sorted);

    })

    test('Filter by Name Z to A', async ({ }) => {

        await productsPage.filterByNameZtoA();
         const names =  await productsPage.getProductNames();
        const sorted = [...names].sort().reverse();
        expect(names).toEqual(sorted);
    })

    test('Filter by Name Price Low to High', async ({ }) => {

        await productsPage.filterByNamePriceLowToHigh();
        const prices = await productsPage.getProductPrices();
        const sorted = [...prices].sort((a, b) => a-b);
        expect(prices).toEqual(sorted);
    })

    test('Filter by Name Price High to Low', async ({ }) => {
        await productsPage.filterByNamePriceHighToLow();
        const prices = await productsPage.getProductPrices();
        const sorted = [...prices].sort((a, b) => b-a); 
        expect(prices).toEqual(sorted);
    })


})