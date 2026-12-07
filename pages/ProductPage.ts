import { expect, Locator, Page } from '@playwright/test';
import { acceptDialog } from '../utils/dialogs';
import { Product } from '../test-data/products';

export class ProductPage {
    readonly page: Page;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
    }

    // I used functions like this when I have to way of getting proper locators
    // I think it's better than unstable locators
    // cleaner option - to return each locator as function and check in test (used in other tests)
    async checkProductDetails(product: Product) {
        await expect(this.page.getByRole('heading', { name: product.name })).toBeVisible();
        await expect(this.page.getByRole('heading', { name: `$${product.price} *includes tax` })).toBeVisible();
        await expect(this.page.getByText('Product description')).toBeVisible();
    }

    async addToCart(): Promise<string> {
        return acceptDialog(this.page, () => this.addToCartButton.click());
    }
}
