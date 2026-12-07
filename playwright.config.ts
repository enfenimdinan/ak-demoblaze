import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true });

export default defineConfig({
    testDir: './tests',
    // website was unstable once with long responses from server
    // raised timeout for this demo purposes
    timeout: 120_000,
    expect: {
        timeout: 30_000,
    },
    fullyParallel: true,
    workers: 1,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: 'html',
    use: {
        baseURL: process.env.BASE_URL,
        trace: 'on-first-retry',
        video: 'on-first-retry',
    },

    // I left only chromium for this demo purposes
    projects: [{ name: 'e2e', use: { ...devices['Desktop Chrome'] } }],
});
