import { expect } from '@playwright/test';
import { test } from '../fixtures';
import { validOrder } from '../test-data/orders';
import { MACBOOK_AIR as laptop } from '../test-data/products';

test.beforeEach(async ({ emptyCart, homePage, productPage }) => {
    await homePage.goto();
    await homePage.filterByCategory(laptop.category);
    await homePage.openProduct(laptop.name);
    await productPage.checkProductDetails(laptop);
});

test('logged-in user can buy a laptop', async ({
    page,
    productPage,
    cartPage,
    placeOrderModal,
    purchaseConfirmation,
}) => {
    await test.step('add laptop to cart', async () => {
        expect(await productPage.addToCart()).toContain('Product added');
    });

    await test.step('cart contains the laptop with the correct total', async () => {
        expect(await cartPage.goto()).toBe(1);
        await expect(cartPage.rows).toHaveCount(1);
        await expect(cartPage.row(laptop.name).getByRole('cell').nth(2)).toHaveText(String(laptop.price));
        await expect(cartPage.total).toHaveText(String(laptop.price));
    });

    await test.step('place order with valid details', async () => {
        await cartPage.placeOrder();
        await expect(placeOrderModal.title).toBeVisible();
        await expect(placeOrderModal.total).toHaveText(`Total: ${laptop.price}`);
        await placeOrderModal.fill(validOrder);
        await placeOrderModal.purchase();
    });

    await test.step('confirmation shows the order summary', async () => {
        await expect(purchaseConfirmation.title).toBeVisible();
        await expect(purchaseConfirmation.details).toContainText(/Id: \d+/);
        await expect(purchaseConfirmation.details).toContainText(`Amount: ${laptop.price} USD`);
        await expect(purchaseConfirmation.details).toContainText(`Card Number: ${validOrder.card}`);
        await expect(purchaseConfirmation.details).toContainText(`Name: ${validOrder.name}`);
        // date is intentionally not asserted: app renders month zero-based (known defect, e.g. 6/11 for 6 Dec)

        await purchaseConfirmation.confirm();
        await expect(page).toHaveURL(/index\.html/);
    });

    await test.step('cart is emptied after purchase', async () => {
        expect(await cartPage.goto()).toBe(0);
        await expect(cartPage.rows).toHaveCount(0);
    });
});

test('order cannot be placed without name and credit card', async ({
    productPage,
    cartPage,
    placeOrderModal,
    purchaseConfirmation,
}) => {
    await productPage.addToCart();
    expect(await cartPage.goto()).toBe(1);

    await cartPage.placeOrder();
    await expect(placeOrderModal.title).toBeVisible();
    await placeOrderModal.fill({ country: validOrder.country, city: validOrder.city });

    expect(await placeOrderModal.purchaseExpectingAlert()).toBe('Please fill out Name and Creditcard.');
    await expect(purchaseConfirmation.title).toBeHidden();
    await expect(placeOrderModal.title).toBeVisible();

    // nothing was bought - laptop is still in the cart
    expect(await cartPage.goto()).toBe(1);
});
