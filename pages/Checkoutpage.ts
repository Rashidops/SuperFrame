import { Page } from "@playwright/test";
import { checkoutpageLocators } from "../locators/CheckoutpageLocator";


export class CheckoutPage {
    constructor(private page: Page) { }

    async getchcekoutElement() {
        return {
            pageInfo: this.page.locator(checkoutpageLocators.pageInfo),
            cancel: this.page.locator(checkoutpageLocators.cancelButton),
            continue: this.page.locator(checkoutpageLocators.continueButton),

        }
    }

    async fillcheckoutDetails(firstName: string, lastName: string, postalcode: string) {
        await this.page.fill(checkoutpageLocators.firstName, firstName);

        await this.page.fill(checkoutpageLocators.lastName, lastName);
        await this.page.fill(checkoutpageLocators.postalcode, postalcode);

    }

         async clcickcancel()
         {
            await this.page.click(checkoutpageLocators.cancelButton);

         }

         async clickonContinue()
         {
            await this.page.click(checkoutpageLocators.continueButton)
         }

         async getErrorMessage()
         {
            return await this.page.locator(checkoutpageLocators.errorMessag).textContent()
         }

}
