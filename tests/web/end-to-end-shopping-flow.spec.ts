/**
 * Test Case: Complete OpenCart customer shopping journey
 *
 * Tags: @master @sanity @regression @web @end-to-end
 *
 * Steps:
 * 1) Open the storefront and register a unique customer
 * 2) Verify registration, then log out
 * 3) Log in again with the newly registered customer
 * 4) Search for the known product and open its details
 * 5) Add it to the cart and validate the cart contents and totals
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { Helper } from "../../utils/helper";

test("End-to-end shopping flow @master @sanity @regression @web @end-to-end", async ({
    page,
    homePage,
    registrationPage,
    loginPage,
    accountPage,
    productPage,
    shoppingCartPage
}) => {
    // Allow time for the full journey when local OpenCart requests are slow.
    test.setTimeout(360_000);

    const product = Helper.getProductDetails();
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `customer-${Date.now()}-${RandomDataUtil.getNumber()}@example.com`,
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(12)
    };
    const pageErrors: string[] = [];

    page.on("pageerror", error => pageErrors.push(error.message));

    await test.step("1) Open the application", async () => {
        expect(await homePage.isStorefrontDisplayed()).toBeTruthy();
    });

    await test.step("2) Register a new customer with unique details", async () => {
        await homePage.openRegistration();
        expect(await registrationPage.isRegistrationPageDisplayed()).toBeTruthy();
        await registrationPage.register(customer);
    });

    await test.step("3) Verify successful registration", async () => {
        expect(await registrationPage.isAccountCreatedDisplayed()).toBeTruthy();
    });

    await test.step("4) Log out", async () => {
        await accountPage.continue();
        expect(await accountPage.isAccountDashboardDisplayed()).toBeTruthy();
        await accountPage.logout();
        expect(await accountPage.isLogoutConfirmationDisplayed()).toBeTruthy();
        await accountPage.continue();
    });

    await test.step("5) Log in with the newly created credentials", async () => {
        await homePage.openLogin();
        await loginPage.login(customer.email, customer.password);
        expect(await accountPage.isAccountDashboardDisplayed()).toBeTruthy();
    });

    await test.step("6) Search for the known product", async () => {
        await homePage.searchForProduct(product.productName);
        await expect(page.getByRole("heading", { name: product.productName, exact: true })).toBeVisible();
    });

    await test.step("7) Open the product details page", async () => {
        await homePage.openProduct(product.productName);
        expect(await productPage.isProductDetailsDisplayed(product.productName)).toBeTruthy();
    });

    await test.step("8) Add the product to the cart", async () => {
        const confirmation = await productPage.addToCart(product.productQuantity);
        expect(confirmation).toContain(product.productName);
    });

    await test.step("9) Open the shopping cart", async () => {
        await homePage.openShoppingCart();
        await expect(page.getByRole("heading", { name: /shopping cart/i })).toBeVisible();
    });

    await test.step("10) Verify the correct product is in the cart", async () => {
        expect(await shoppingCartPage.isProductDisplayed(product.productName)).toBeTruthy();
    });

    await test.step("11) Verify the cart quantity", async () => {
        expect(await shoppingCartPage.getProductQuantity(product.productName)).toBe(product.productQuantity);
    });

    await test.step("12) Verify the product price", async () => {
        expect(await shoppingCartPage.getProductUnitPrice(product.productName)).toBe(product.totalPrice);
    });

    await test.step("13) Verify the product line total", async () => {
        expect(await shoppingCartPage.getProductLineTotal(product.productName)).toBe(product.totalPrice);
    });

    await test.step("14) Verify the applicable cart total", async () => {
        expect(await shoppingCartPage.getCartTotal()).toBe(product.totalPrice);
    });

    await test.step("15) Verify the journey completed without page errors", async () => {
        expect(pageErrors).toEqual([]);
    });

    console.log("✅ Completed the end-to-end shopping flow successfully.");
});
