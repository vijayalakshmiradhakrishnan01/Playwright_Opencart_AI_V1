import { Locator, Page } from "@playwright/test";

export class LoginPage {
    // Locators
    private readonly emailField: Locator;
    private readonly passwordField: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.emailField = page.getByLabel("E-Mail Address");
        this.passwordField = page.getByLabel("Password", { exact: true });
        this.loginButton = page.getByRole("button", { name: "Login", exact: true });
    }

    /**
     * Completes the login form.
     * @param email - Customer email address
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}
