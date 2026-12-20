import { Locator, Page } from "@playwright/test";

export class AccountPage {
    // Locators
    private readonly accountHeading: Locator;
    private readonly accountMenu: Locator;
    private readonly logoutLink: Locator;
    private readonly logoutHeading: Locator;
    private readonly continueLink: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.accountHeading = page.locator("#content").getByRole("heading", { name: "My Account", exact: true });
        this.accountMenu = page.getByText("My Account", { exact: true }).first();
        this.logoutLink = page.locator("#top-links").getByRole("link", { name: "Logout", exact: true });
        this.logoutHeading = page.getByRole("heading", { name: "Account Logout", exact: true });
        this.continueLink = page.getByRole("link", { name: "Continue", exact: true });
    }

    /**
     * Checks whether the authenticated account page is displayed.
     * @returns Promise<boolean> - true when the account heading is visible
     */
    async isAccountDashboardDisplayed(): Promise<boolean> {
        try {
            await this.accountHeading.waitFor({ state: "visible" });
            return true;
        } catch (error) {
            console.log(`Error checking account dashboard: ${error}`);
            return false;
        }
    }

    /**
     * Logs out the current customer.
     */
    async logout(): Promise<void> {
        await this.accountMenu.click();
        await this.logoutLink.click();
    }

    /**
     * Checks whether the logout confirmation page is displayed.
     * @returns Promise<boolean> - true when the logout heading is visible
     */
    async isLogoutConfirmationDisplayed(): Promise<boolean> {
        try {
            await this.logoutHeading.waitFor({ state: "visible" });
            return true;
        } catch (error) {
            console.log(`Error checking logout confirmation: ${error}`);
            return false;
        }
    }

    /**
     * Continues from an account confirmation page.
     */
    async continue(): Promise<void> {
        await this.continueLink.click();
    }
}
