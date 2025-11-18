import { BasePage } from "./basePage";

export class CheckoutCompletePage extends BasePage {

    async getConfirmationMessage() {
        const confirmationMessage = await this.page.locator('[data-test="complete-header"]').textContent();
        return confirmationMessage;
    }

    async backToHome() {
        await this.page.locator('[data-test="back-to-products"]').click();
    }
}