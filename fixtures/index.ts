import { BrowserContext, request as apiRequest, test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginModal } from '../pages/LoginModal';
import { getBaseUrl, getTestUser } from '../utils/env';
import { NavBar } from '../pages/NavBar';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { PlaceOrderModal } from '../pages/PlaceOrderModal';
import { PurchaseConfirmation } from '../pages/PurchaseConfirmation';
import { clearCart, loginViaApi } from '../utils/api';

type Fixtures = {
    homePage: HomePage;
    navBar: NavBar;
    loginModal: LoginModal;
    productPage: ProductPage;
    cartPage: CartPage;
    placeOrderModal: PlaceOrderModal;
    purchaseConfirmation: PurchaseConfirmation;
    testUser: { username: string; password: string };
    emptyCart: void;
};

type StorageState = Awaited<ReturnType<BrowserContext['storageState']>>;

type WorkerFixtures = {
    authState: StorageState;
};

export const test = base.extend<Fixtures, WorkerFixtures>({
    // one API login per worker, kept in memory. The site sets tokenp_ from JS (document.cookie),
    // not via Set-Cookie, so we put the cookie into the context ourselves
    authState: [
        async ({ browser }, use) => {
            const { username, password } = getTestUser();
            const request = await apiRequest.newContext();
            const token = await loginViaApi(request, username, password);
            await request.dispose();

            const context = await browser.newContext();
            await context.addCookies([{ name: 'tokenp_', value: token, url: getBaseUrl() }]);
            await use(await context.storageState());
            await context.close();
        },
        { scope: 'worker' },
    ],

    storageState: async ({ authState }, use) => {
        await use(authState);
    },

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    navBar: async ({ page }, use) => {
        await use(new NavBar(page));
    },

    loginModal: async ({ page }, use) => {
        await use(new LoginModal(page));
    },

    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    placeOrderModal: async ({ page }, use) => {
        await use(new PlaceOrderModal(page));
    },

    purchaseConfirmation: async ({ page }, use) => {
        await use(new PurchaseConfirmation(page));
    },

    testUser: async ({}, use) => {
        await use(getTestUser());
    },

    emptyCart: async ({ request, testUser }, use) => {
        await clearCart(request, testUser.username);
        await use();
    },
});
