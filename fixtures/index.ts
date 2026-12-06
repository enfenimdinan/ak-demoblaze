import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginModal } from '../pages/LoginModal';
import { getTestUser } from '../utils/env';
import { NavBar } from '../pages/NavBar';

type Fixtures = {
    homePage: HomePage;
    navBar: NavBar;
    loginModal: LoginModal;
    testUser: { username: string; password: string };
};

export const test = base.extend<Fixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    navBar: async ({ page }, use) => {
        await use(new NavBar(page));
    },

    loginModal: async ({ page }, use) => {
        await use(new LoginModal(page));
    },

    testUser: async ({}, use) => {
        await use(getTestUser());
    },
});
