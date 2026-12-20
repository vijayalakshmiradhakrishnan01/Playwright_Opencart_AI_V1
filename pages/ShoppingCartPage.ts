import { Locator, Page } from "@playwright/test";

export class ShoppingCartPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Checks whether the requested product appears in the cart.
     * @param productName - Expected product name
     * @returns Promise<boolean> - true when the product row is visible
     */
    async isProductDisplayed(productName: string): Promise<boolean> {
        try {
            await this.productRow(productName).waitFor({ state: "visible" });
            return true;
        } catch (error) {
            console.log(`Error checking shopping cart product: ${error}`);
            return false;
        }
    }

    /**
     * Reads the cart quantity for the requested product.
     * @param productName - Product name in the cart
     * @returns Promise<string> - Quantity shown in the cart
     */
    async getProductQuantity(productName: string): Promise<string> {
        return await this.productRow(productName).locator('input[name^="quantity"]').inputValue();
    }

    /**
     * Reads the unit price for the requested product.
     * @param productName - Product name in the cart
     * @returns Promise<string> - Unit price shown in the cart
     */
    async getProductUnitPrice(productName: string): Promise<string> {
        return (await this.productRow(productName).getByRole("cell").nth(4).innerText()).trim();
    }

    /**
     * Reads the line total for the requested product.
     * @param productName - Product name in the cart
     * @returns Promise<string> - Line total shown in the cart
     */
    async getProductLineTotal(productName: string): Promise<string> {
        return (await this.productRow(productName).getByRole("cell").nth(5).innerText()).trim();
    }

    /**
     * Reads the overall cart total.
     * @returns Promise<string> - Total shown in the cart summary
     */
    async getCartTotal(): Promise<string> {
        const totalRow = this.page
            .getByRole("row")
            .filter({ hasText: "Total:" })
            .last();
        return (await totalRow.getByRole("cell").last().innerText()).trim();
    }

    private productRow(productName: string): Locator {
        return this.page.getByRole("row").filter({ hasText: productName });
    }
}
