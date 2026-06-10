import { test, expect } from '@playwright/test';
// import { BASE_URL, PASSWORD, USERNAME } from '../utils/envConfig';

import { BASE_URL, PASSWORD, USERNAME } from '../utils/envConfig';
import { ProductsPages } from '../pages/ProductsPages';
import { LoginPages } from '../pages/LoginPages';
import { LoginLocators } from '../locators/LoginLocators';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { checkoutData } from '../test-data/CheckOutData';




test.describe('cartpage validation', () => {

  let loginPage: LoginPages
  let productsPage: ProductsPages
  let cartPage: CartPage
  let checkoutPage: CheckoutPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPages(page);
    productsPage = new ProductsPages(page);
    cartPage = new CartPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await productsPage.addFirstProductToCart();
    checkoutPage = new CheckoutPage(page);
    await productsPage.clickoncartLink();

  })

  test("validate checkout Page UI Elements and url ", async ({ page }) => {
    await cartPage.clickChecckOutButton();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    const elements = await checkoutPage.getchcekoutElement();
    await expect(elements.cancel).toBeVisible();
    await expect(elements.pageInfo).toBeVisible();
    await expect(elements.continue).toBeVisible();


  })


  test("validate cancel button functionalityl ", async ({ page }) => {
    await cartPage.clickChecckOutButton();
    await checkoutPage.clcickcancel();
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");


  })


  test("validate continue  button functionalityl ", async ({ page }) => {
    await cartPage.clickChecckOutButton();
    await checkoutPage.clcickcancel();
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");


  })


    test.only("validate the error wehn clicking on continue with no data ", async ({ page }) => {

    await cartPage.clickChecckOutButton();
    await checkoutPage.clickonContinue();
    const error  = await  checkoutPage.getErrorMessage(); 
    expect (error?.trim()).toBe("Error: First Name is required");

  })





})