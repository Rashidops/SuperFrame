import { test, expect } from '@playwright/test';
import { BASE_URL, PASSWORD, USERNAME } from '../utils/envConfig';
import { ProductsPages } from '../pages/ProductsPages';
import { LoginPages } from '../pages/LoginPages';
import { LoginLocators } from '../locators/LoginLocators';
import { ProductsPageLocators } from '../locators/ProductsPage.locators';
import { productsToCart } from '../test-data/products';
// import { CartPage } from '../pages/cartpage';
import { CartPage } from '../pages/CartPage';

test.describe('cartpage validation', () => {

    let loginPage: LoginPages
    let productsPage: ProductsPages
    let cartPage: CartPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPages(page);
        productsPage = new ProductsPages(page);
        cartPage = new CartPage(page);

        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    })

    test("validate cart page URL and UI Elements", async ({ page }) => {

        await productsPage.addFirstProductToCart();
        await productsPage.clickoncartLink();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
        const ui = cartPage.getCartPageElements()
        await expect((await ui).cartTitle).toBeVisible()
        expect((await ui).shpoingcart).toBeVisible()
        expect(((await ui).checkout)).toBeVisible()
        // expect

    })

    test("Continue Shoping Functionlity", async ({ page }) => {
        await productsPage.addFirstProductToCart();
        await productsPage.clickoncartLink();
        await cartPage.clickContinueShopping();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

    test("vALIDATE First product in a cart page", async ({ page }) => {

        const FirstProduct = await productsPage.getFirstProductDetails();
        await productsPage.addFirstProductToCart();
        await productsPage.clickoncartLink();

        const cartProduct = await cartPage.getCartProducts();
        expect(cartProduct).toEqual(FirstProduct);

    })



    test.only("Validate All products in a cart page ", async ({ page }) => {

        const allProductsDetails = await productsPage.getAllProductsDetails();
        await productsPage.addAllProductsToCart();
        await productsPage.clickoncartLink();
        // const cartProducts = await cartPage.getCartProducts();
        const cartProducts = await cartPage.getAllCartProducts(); // ✅ changed
        expect(cartProducts).toEqual(allProductsDetails);

    })

    test.only("validate Specific products to the Added  cart page", async ({ page }) => 
        {
   
            const getspecficproductsDetails = await productsPage.addSpecificProductsToCart(productsToCart);
            await productsPage.addSpecificProductsToCart(productsToCart);
            await productsPage.clickoncartLink();
            const   cartProducts = await cartPage.getCartProducts();
            expect(cartProducts).toEqual(getspecficproductsDetails);



    })

    test("Vlaidate remove products functionlaity 2", async ({ page }) => {

            const getspecficproductsDetails = await productsPage.addSpecificProductsToCart(productsToCart);
            await productsPage.addSpecificProductsToCart(productsToCart);
            await productsPage.clickoncartLink();
            const   cartProducts = await cartPage.getCartProducts();
            expect(cartProducts).toEqual(getspecficproductsDetails);

    })





})