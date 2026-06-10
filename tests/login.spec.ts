import {test, expect} from '@playwright/test';
import {LoginPages} from '../pages/LoginPages';

import { BASE_URL, PASSWORD, USERNAME } from '../utils/envConfig'

test('Login to saucedemo application with valid credentials', async ({page}) => {
 
     const loginPage = new LoginPages(page);


    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

});