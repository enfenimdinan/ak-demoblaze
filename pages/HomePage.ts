import { Locator, Page } from '@playwright/test';
import { ProductCategory } from '../test-data/products';

export class HomePage {
    readonly page: Page;
    readonly categoryTitle: Locator;
    readonly productCards: Locator;

    constructor(page: Page) {
        this.page = page;
        this.categoryTitle = page.getByRole('link', { name: 'CATEGORIES' });
        this.productCards = page.locator('#tbodyid .card');
    }

    async goto() {
        await this.page.goto('');
    }

    filterSection(category: ProductCategory): Locator {
        return this.page.getByRole('link', { name: category, exact: true });
    }

    async filterByCategory(category: ProductCategory) {
        await this.filterSection(category).click();
    }

    productCard(name: string): Locator {
        return this.productCards.filter({ has: this.page.getByRole('link', { name, exact: true }) });
    }

    async openProduct(name: string) {
        await this.productCard(name).getByRole('link', { name, exact: true }).click();
    }
}
