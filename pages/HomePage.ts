import { Locator, Page } from '@playwright/test';
import { ProductCategory } from "../test-data/products";

export class HomePage {
    readonly page: Page;
    readonly productCards: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productCards = page.locator('#tbodyid .card');
    }

    async goto() {
        await this.page.goto('');
    }

    async filterByCategory(category: ProductCategory) {
        await this.page.getByRole('link', { name: category, exact: true }).click();
    }

    productCard(name: string): Locator {
        return this.productCards.filter({ has: this.page.getByRole('link', { name, exact: true }) });
    }

    async openProduct(name: string) {
        await this.productCard(name).getByRole('link', { name, exact: true }).click();
    }
}
