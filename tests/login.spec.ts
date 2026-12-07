import { test } from '../fixtures';
import { expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

// depends on project - sometimes we don't need a describe wrap
// so here I'm not using test suit on purpose - playwright group test by file anyway
test('user can log in with valid credentials', async ({ homePage, navBar, loginModal, testUser }) => {
    await homePage.goto();
    await navBar.loginLink.click();
    await expect(loginModal.modalTitle).toBeVisible();
    await expect(loginModal.usernameLabel).toBeVisible();
    await expect(loginModal.passwordLabel).toBeVisible();

    await loginModal.login(testUser.username, testUser.password);
    await expect(navBar.welcomeUserLink).toHaveText(`Welcome ${testUser.username}`);
    await expect(navBar.logoutLink).toBeVisible();
    await expect(navBar.loginLink).toBeHidden();
});
