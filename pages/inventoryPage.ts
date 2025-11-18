import { BasePage } from "./basePage";

export class InventoryPage extends BasePage {

    async addFirstThreeProductsToCart() {
    const productItems = await this.page.locator('.inventory_item').all();
    const addedProducts: string[] = [];

    for (let i = 0; i < 3 && i < productItems.length; i++) {
        const productName = await productItems[i].locator('.inventory_item_name').textContent();
        if (productName) addedProducts.push(productName);
        await productItems[i].locator('button[data-test^="add-to-cart"]').click();
    }

    return addedProducts;
}

    async goToCart() {
        await this.page.locator('[data-test="shopping-cart-link"]').click();
    }

    async openProductDetail(productName: string) {
        await this.page.locator('.inventory_item_name', { hasText: productName }).click();
    }

    async removeFirstThreeFromCart() {
        const removeButtons = await this.page.locator('button[data-test^="remove"]').all();
        for (let i = 0; i < 3 && i < removeButtons.length; i++) {
            await removeButtons[i].click();
        }
    }

    async removeFirstItemInCart() {
        const removeButtons = await this.page.locator('button[data-test^="remove"]').all();
        removeButtons[0].click();
    }
}
