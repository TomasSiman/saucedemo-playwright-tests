import { BasePage } from "./basePage";
import { testData, users } from '../data/testData';

export class SortItemsPage extends BasePage {

    async sortByNameAZ() {
        await this.page.waitForSelector('[data-test="product-sort-container"]', { state: 'attached' });
        await this.page.locator('[data-test="product-sort-container"]').selectOption('az');
        return await this.page.locator('.inventory_item_name').allTextContents();
    }

    async sortByNameZA() {
        await this.page.waitForSelector('[data-test="product-sort-container"]', { state: 'attached' });
        await this.page.locator('[data-test="product-sort-container"]').selectOption('za');
        return await this.page.locator('.inventory_item_name').allTextContents();
    }

    async sortByPriceLowHigh() {
        await this.page.waitForSelector('[data-test="product-sort-container"]', { state: 'attached' });
        await this.page.locator('[data-test="product-sort-container"]').selectOption('lohi');
        return await this.page.locator('.inventory_item_price').allTextContents();
    }

    async sortByPriceHighLow() {
        await this.page.waitForSelector('[data-test="product-sort-container"]', { state: 'attached' });
        await this.page.locator('[data-test="product-sort-container"]').selectOption('hilo');
        return await this.page.locator('.inventory_item_price').allTextContents();
    }

};

