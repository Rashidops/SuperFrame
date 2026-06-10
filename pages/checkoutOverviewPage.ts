import {Page} from '@playwright/test';

import { checkoutoverviewLocators } from '../locators/checkoutOverviewlocators';

import { checkoutpageLocators } from '../locators/CheckoutpageLocator';



export class checkoutOverviewPage
{
     constructor(private page : Page){}

     async getcheckoutOverviewElements()
     {
        return {
           
          
             pageInfo: this.page.locator(checkoutoverviewLocators.pageInfo),
             cancelButton : this.page.locator(checkoutoverviewLocators.cancelButton),
             finishButton : this.page.locator(checkoutoverviewLocators.finishButton),

        }
     }
async getOverviewProducts()
{
    const name = await this.page.locator(checkoutoverviewLocators.productName).first().textContent();
    const description = await this.page.locator(checkoutoverviewLocators.prodcutDescription).first().textContent(); // ✅ added .textContent()
    const price = await this.page.locator(checkoutoverviewLocators.productPrice).first().textContent();

    const product = {
        name: name?.trim() ?? '',
        description: description?.trim() ?? '',
        price: price ? parseFloat(price.replace('$', '')) : 0
    };

    console.log("✅ Cart Product:", product);
    return product;
}

async getItemTotal()
{
    const text  = await this.page.locator(checkoutoverviewLocators.itemTotal).textContent();
    return text?.replace("Item total  : $", " ").trim();
}

 async  getTax()
 {
    const text  = await this.page.locator(checkoutoverviewLocators.tax).textContent();
    return text?.replace("Item total  : $", " ").trim();
 }

 async getTotal()
 {
        const text  = await this.page.locator(checkoutoverviewLocators.total).textContent();
    return text?.replace("Item total  : $", " ").trim();

 }

}