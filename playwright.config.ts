import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';
import path from 'path';
import { STORAGE_STATE } from './utils/paths';

dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true });

const GUEST_TESTS = /login\.spec\.ts/;

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: 'html',
    use: {
        baseURL: 'https://www.demoblaze.com',
        trace: 'on-first-retry',
        video: 'on-first-retry',
    },

    // I left only chromium for this demo purposes
    // split according to auth state (login - guest project, authenticated - buying
    projects: [
        { name: 'setup', testMatch: /.*\.setup\.ts/ },
        { name: 'guest', testMatch: GUEST_TESTS, use: { ...devices['Desktop Chrome'] } },
        {
            name: 'authenticated',
            testIgnore: GUEST_TESTS,
            dependencies: ['setup'],
            workers: 1,
            use: { ...devices['Desktop Chrome'], storageState: STORAGE_STATE },
        },
    ],
});
