import { expect } from '@playwright/test';
import { test } from '../fixtures';
import { MACBOOK_AIR as laptop } from '../test-data/products';
import { HomePage } from '../pages/HomePage';
import { NavBar } from '../pages/NavBar';
import { LoginModal } from '../pages/LoginModal';
import { CartPage } from '../pages/CartPage';
import { getBaseUrl } from '../utils/env';

// noinspection JSUnusedLocalSymbols
test('cart is kept after logout and login in a fresh browser', async ({
    emptyCart,
    browser,
    testUser,
    homePage,
    navBar,
    productPage,
    cartPage,
}) => {
    await test.step('add laptop to cart', async () => {
        await homePage.goto();
        await homePage.filterByCategory(laptop.category);
        await homePage.openProduct(laptop.name);
        await productPage.checkProductDetails(laptop);
        expect(await productPage.addToCart()).toContain('Product added');
    });

    await test.step('log out - anonymous cart is empty', async () => {
        await navBar.logoutLink.click();
        await expect(navBar.loginLink).toBeVisible();

        const items = await cartPage.getItems(() => navBar.cartLink.click());
        expect(items).toHaveLength(0);
        await expect(cartPage.rows).toHaveCount(0);
    });

    await test.step('log in again in a fresh browser context - laptop is still in cart', async () => {
        // empty storage so the worker auth cookie is not reused
        const context = await browser.newContext({ baseURL: getBaseUrl(), storageState: { cookies: [], origins: [] } });
        try {
            const page = await context.newPage();
            const freshHome = new HomePage(page);
            const freshNavBar = new NavBar(page);
            const freshLogin = new LoginModal(page);
            const freshCart = new CartPage(page);

            await freshHome.goto();
            await expect(freshNavBar.loginLink).toBeVisible();
            await freshNavBar.loginLink.click();
            await freshLogin.fillLoginData(testUser.username, testUser.password);
            await freshLogin.submitButton.click();
            await expect(freshNavBar.welcomeUserLink).toHaveText(`Welcome ${testUser.username}`);

            await freshNavBar.cartLink.click();
            await expect(freshCart.rows).toHaveCount(1);
            await expect(freshCart.productRow(laptop.name).getByRole('cell').nth(2)).toHaveText(String(laptop.price));
            await expect(freshCart.total).toHaveText(String(laptop.price));
        } finally {
            await context.close();
        }
    });
});
