import { expect } from '@playwright/test';
import { test } from '../fixtures';
import { validOrderDetails } from '../test-data/orders';
import { MACBOOK_AIR as laptop, MACBOOK_PRO as secondLaptop } from '../test-data/products';

// might trigger warning that empty cart is not used
// but we need to call it to run api
// noinspection JSUnusedLocalSymbols
test.beforeEach(async ({ emptyCart, homePage, productPage }) => {
    await homePage.goto();
    await homePage.filterByCategory(laptop.category);
    await homePage.openProduct(laptop.name);
    await productPage.checkProductDetails(laptop);
});

test('user can buy a laptop', async ({
    navBar,
    homePage,
    productPage,
    cartPage,
    placeOrderModal,
    orderConfirmation,
}) => {
    await test.step('add laptop to cart', async () => {
        expect(await productPage.addToCart()).toContain('Product added');
    });

    await test.step('cart contains the laptop with the correct total', async () => {
        await navBar.cartLink.click();
        await expect(cartPage.rows).toHaveCount(1);
        await expect(cartPage.productRow(laptop.name).getByRole('cell').nth(2)).toHaveText(String(laptop.price));
        await expect(cartPage.total).toHaveText(String(laptop.price));
    });

    await test.step('place order with valid details', async () => {
        await cartPage.placeOrderButton.click();
        await expect(placeOrderModal.title).toBeVisible();
        await expect(placeOrderModal.total).toHaveText(`Total: ${laptop.price}`);
        await placeOrderModal.fillOrderFields(validOrderDetails);
        await placeOrderModal.purchaseButton.click();
    });

    await test.step('confirmation shows the order summary', async () => {
        await expect(orderConfirmation.title).toBeVisible();
        await expect(orderConfirmation.details).toContainText(/Id: \d+/);
        await expect(orderConfirmation.details).toContainText(`Amount: ${laptop.price} USD`);
        await expect(orderConfirmation.details).toContainText(`Card Number: ${validOrderDetails.card}`);
        await expect(orderConfirmation.details).toContainText(`Name: ${validOrderDetails.name}`);

        await expect(orderConfirmation.dialog).toHaveClass(/\bvisible\b/);
        await orderConfirmation.confirmButton.click();
        await expect(homePage.productCards.filter({ visible: true })).toHaveCount(9);
    });

    await test.step('cart is emptied after purchase', async () => {
        const items = await cartPage.getItems(() => navBar.cartLink.click());
        expect(items).toHaveLength(0);
        await expect(cartPage.rows).toHaveCount(0);
    });
});

test('user can buy two laptops with the correct total', async ({
    navBar,
    homePage,
    productPage,
    cartPage,
    placeOrderModal,
    orderConfirmation,
}) => {
    const laptops = [laptop, secondLaptop];
    const expectedTotal = laptops.reduce((sum, item) => sum + item.price, 0);

    await test.step('add two different laptops to cart', async () => {
        expect(await productPage.addToCart()).toContain('Product added');

        await homePage.goto();
        await homePage.filterByCategory(secondLaptop.category);
        await homePage.openProduct(secondLaptop.name);
        await productPage.checkProductDetails(secondLaptop);
        expect(await productPage.addToCart()).toContain('Product added');
    });

    await test.step('cart contains both laptops with the summed total', async () => {
        const items = await cartPage.getItems(() => navBar.cartLink.click());
        expect(items).toHaveLength(2);

        await expect(cartPage.rows).toHaveCount(2);
        for (const item of laptops) {
            await expect(cartPage.productRow(item.name).getByRole('cell').nth(2)).toHaveText(String(item.price));
        }
        await expect(cartPage.total).toHaveText(String(expectedTotal));
    });

    await test.step('place order - modal shows the summed total', async () => {
        await cartPage.placeOrderButton.click();
        await expect(placeOrderModal.title).toBeVisible();
        await expect(placeOrderModal.total).toHaveText(`Total: ${expectedTotal}`);
        await placeOrderModal.fillOrderFields(validOrderDetails);
        await placeOrderModal.purchaseButton.click();
    });

    await test.step('confirmation amount is the sum of both laptops', async () => {
        await expect(orderConfirmation.title).toBeVisible();
        await expect(orderConfirmation.details).toContainText(`Amount: ${expectedTotal} USD`);
        await expect(orderConfirmation.dialog).toHaveClass(/\bvisible\b/);
        await orderConfirmation.confirmButton.click();
        await expect(homePage.productCards.filter({ visible: true })).toHaveCount(9);
    });

    await test.step('both items are removed from cart after purchase', async () => {
        const items = await cartPage.getItems(() => navBar.cartLink.click());
        expect(items).toHaveLength(0);
        await expect(cartPage.rows).toHaveCount(0);
    });
});

test('order cannot be placed without name and credit card', async ({
    navBar,
    productPage,
    cartPage,
    placeOrderModal,
    orderConfirmation,
}) => {
    // would be great to use api to setup test before running it
    await productPage.addToCart();
    await navBar.cartLink.click();
    await expect(cartPage.rows).toHaveCount(1);

    await cartPage.placeOrderButton.click();
    await expect(placeOrderModal.title).toBeVisible();
    await placeOrderModal.fillOrderFields({ country: validOrderDetails.country, city: validOrderDetails.city });

    expect(await placeOrderModal.getPurchaseDialogMessage()).toBe('Please fill out Name and Creditcard.');
    await expect(orderConfirmation.title).toBeHidden();
    await expect(placeOrderModal.title).toBeVisible();

    // nothing was bought - laptop is still in the cart
    await expect(cartPage.rows).toHaveCount(1);
});
