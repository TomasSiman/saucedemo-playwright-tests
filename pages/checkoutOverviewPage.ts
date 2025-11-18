import { BasePage } from "./basePage";

export class CheckoutOverviewPage extends BasePage {

    async getItemPrices() {
        const priceTexts = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();

        const prices = priceTexts
            .filter(t => t !== null)
            .map(t => parseFloat(t.replace('$', '')));

        return prices;
    }

    async getItemTotal() {
        const subtotalTextArr = await this.page.locator('[data-test="subtotal-label"]').allTextContents();
        const subtotal = subtotalTextArr
            .filter(t => t !== null)
            .map(t => parseFloat(t.replace('Item total: $', '')))[0];
        return subtotal;
    }

    async finish() {
        await this.page.locator('[data-test="finish"]').click();
    }

}