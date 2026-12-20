import { Locator, Page } from "@playwright/test";

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly accountMenu: Locator;
    private readonly searchField: Locator;
    private readonly shoppingCartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.accountMenu = page.getByText("My Account", { exact: true }).first();
        this.searchField = page.getByPlaceholder("Search");
        this.shoppingCartLink = page.locator("#top-links").getByRole("link", { name: /shopping cart/i });
    }

    /**
     * Checks whether the storefront is available.
     * @returns Promise<boolean> - true when the product search field is visible
     */
    async isStorefrontDisplayed(): Promise<boolean> {
        try {
            return await this.searchField.isVisible();
        } catch (error) {
            console.log(`Error checking storefront: ${error}`);
            return false;
        }
    }

    /**
     * Opens the customer registration page.
     */
    async openRegistration(): Promise<void> {
        await this.accountMenu.click();
        await this.page.getByRole("link", { name: "Register", exact: true }).click();
    }

    /**
     * Opens the customer login page.
     */
    async openLogin(): Promise<void> {
        await this.accountMenu.click();
        await this.page.getByRole("link", { name: "Login", exact: true }).click();
    }

    /**
     * Searches the product catalog.
     * @param productName - Product name to search for
     */
    async searchForProduct(productName: string): Promise<void> {
        await this.searchField.fill(productName);
        await this.searchField.press("Enter");
    }

    /**
     * Opens a product from the current search results.
     * @param productName - Name of the product to open
     */
    async openProduct(productName: string): Promise<void> {
        await this.page.getByRole("heading", { name: productName, exact: true }).getByRole("link").click();
    }

    /**
     * Opens the shopping cart from the header.
     */
    async openShoppingCart(): Promise<void> {
        await this.shoppingCartLink.click();
    }
}
