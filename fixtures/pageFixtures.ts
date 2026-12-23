import { test as base } from "@playwright/test";
import dotenv from "dotenv";
import { AccountPage } from "../pages/AccountPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";

dotenv.config();

const appUrl = process.env.WEB_APP_URL;

if (!appUrl) {
    throw new Error("WEB_APP_URL must be set in the .env file.");
}

type PageFixtures = {
    homePage: HomePage;
    registrationPage: RegistrationPage;
    loginPage: LoginPage;
    accountPage: AccountPage;
    productPage: ProductPage;
    shoppingCartPage: ShoppingCartPage;
};

export const test = base.extend<PageFixtures>({
    homePage: async ({ page }, use) => {
        await page.goto(appUrl, {
    waitUntil: "domcontentloaded",
    timeout: 60000
});
        await use(new HomePage(page));
    },
    registrationPage: async ({ page }, use) => {
        await use(new RegistrationPage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    accountPage: async ({ page }, use) => {
        await use(new AccountPage(page));
    },
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    shoppingCartPage: async ({ page }, use) => {
        await use(new ShoppingCartPage(page));
    }
});

test.afterEach(async ({ page, context }) => {
    if (!page.isClosed()) {
        await page.close();
    }
    await context.close();
});

export { expect } from "@playwright/test";
