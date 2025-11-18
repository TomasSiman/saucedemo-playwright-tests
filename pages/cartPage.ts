import { BasePage } from "./basePage";

export class CartPage extends BasePage {

    async removeFirstItemFromCart() {
        const removeButtons = await this.page.locator('button[data-test^="remove"]').all();
        if (removeButtons.length > 0) {
            await removeButtons[0].click();
        }
    }

    async goToCheckout() {
        await this.page.locator('[data-test="checkout"]').click();
    }

}