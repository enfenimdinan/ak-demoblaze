# ak-demoblaze

## Setup

You need **Git** and **Node.js** (LTS version). Check whether you have them:

```bash
git --version
node --version
```

If a command is not found, install it:

- Git: https://git-scm.com/downloads
- Node.js: https://nodejs.org (download the **LTS** version; it includes `npm`)

If you installed Git or Node.js just now, close the terminal and open a new one first, so it finds them.

Then run these commands one by one:

```bash
# 1. Download the project and go into its folder
git clone https://github.com/enfenimdinan/ak-demoblaze.git
cd ak-demoblaze

# 2. Install project dependencies
npm ci

# 3. Install the Chromium browser that Playwright uses
npx playwright install chromium

# 4. Create your settings file from the example
cp .env.example .env
```

The `.env` file already contains a test account, so you don't need to change anything.

## Run the tests

| What                                                  | Command               |
|-------------------------------------------------------|-----------------------|
| Run all tests (no browser window)                     | `npm test`            |
| Run with a visible browser                            | `npm run test:headed` |
| Open Playwright UI (pick and watch tests) - recommend | `npm run test:ui`     |
| Open the HTML report of the last run                  | `npm run report`      |

To run one file: `npx playwright test tests/order.spec.ts`

`npm run report` opens the report in your browser; press `Ctrl + C` in the terminal to stop it.

A full run can take a few minutes. The demo server is slow sometimes, so timeouts are set high on purpose.

## If a test fails

- Run `npm run report` to see which step failed, with a screenshot and trace.
- Failure details are also saved in the `test-results/` folder.
- A failure saying `Missing env variable` means step 4 of setup was skipped.

## What is tested

| File                  | Test                                                 |
|-----------------------|------------------------------------------------------|
| `tests/login.spec.ts` | Log in with valid credentials                        |
|                       | Wrong password shows an error                        |
|                       | Unknown username shows an error                      |
| `tests/order.spec.ts` | Buy one laptop                                       |
|                       | Buy two laptops, total is the sum of both prices     |
|                       | Order can't be placed without name and card          |
| `tests/cart.spec.ts`  | Cart is kept after logout and login in a new browser |

## Why those tests?

Since I don't have much time(as stated in assigment), main focus: happy paths and clarity of feedback for user in negative scenarios.

Most important two happy paths:

- login - user is able to login into account and see their cart
- order laptop - that user is able to complete full flow of ordering item

We also need to ensure that with ordering several items user see correct data on cart and order confirmation:

- order two laptops

As for negative tests we have:

- login with wrong password - important to provide to user valid info
- login with wrong username - important to provide to user valid info
- order without required data - not creating order without name or card info to avoid invalid orders and provides user clear feedback

As for saving cart across sessions - I would say it not something that critical, and depends on how much time do we have
to create coverage for it as well. But I added it as well:
- cart is saved across sessions

## Project structure

```
tests/       test files
pages/       page objects (locators and actions for each page)
fixtures/    shared test setup (login, empty cart before tests)
test-data/   products and order details used in tests
utils/       API helpers, dialog handling, env variables
```

There also a few api calls which used to save time and raise test stability.

## Notes

The website's backend was slow during development, so data took a long time to load. I raised the timeouts because of
that.

There are comments here and there in the project. They're just extra explanations from me.

In the end I realized you probably meant only the order test cases, but I did login as well. Feel free to ignore those
tests if they're not relevant.
