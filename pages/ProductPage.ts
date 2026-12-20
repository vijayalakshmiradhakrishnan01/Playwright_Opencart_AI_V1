import { Locator, Page } from "@playwright/test";

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly quantityField: Locator;
    private readonly addToCartButton: Locator;
    private readonly addedToCartAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.quantityField = page.locator("#input-quantity");
        this.addToCartButton = page.getByRole("button", { name: /add to cart/i });
        this.addedToCartAlert = page.locator(".alert-success");
    }

    /**
     * Checks whether the requested product details page is displayed.
     * @param productName - Expected product heading
     * @returns Promise<boolean> - true when the product heading is visible
     */
    async isProductDetailsDisplayed(productName: string): Promise<boolean> {
        try {
            await this.page.getByRole("heading", { name: productName, exact: true }).waitFor({ state: "visible" });
            return true;
        } catch (error) {
            console.log(`Error checking product details: ${error}`);
            return false;
        }
    }

    /**
     * Adds the selected quantity of the product to the cart.
     * @param quantity - Quantity to add
     * @returns Promise<string> - The storefront confirmation text
     */
    async addToCart(quantity: string): Promise<string> {
        await this.quantityField.fill(quantity);
        await this.addToCartButton.click();
        await this.addedToCartAlert.waitFor({ state: "visible" });
        return await this.addedToCartAlert.innerText();
    }
}
