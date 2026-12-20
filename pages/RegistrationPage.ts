import { Locator, Page } from "@playwright/test";

export type CustomerRegistration = {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
};

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly emailField: Locator;
    private readonly telephoneField: Locator;
    private readonly passwordField: Locator;
    private readonly confirmPasswordField: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;
    private readonly createdHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.firstNameField = page.getByPlaceholder("First Name");
        this.lastNameField = page.getByPlaceholder("Last Name");
        this.emailField = page.getByPlaceholder("E-Mail");
        this.telephoneField = page.getByPlaceholder("Telephone");
        this.passwordField = page.getByPlaceholder("Password", { exact: true });
        this.confirmPasswordField = page.getByPlaceholder("Password Confirm", { exact: true });
        this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
        this.continueButton = page.getByRole("button", { name: "Continue", exact: true });
        this.createdHeading = page.getByRole("heading", {
            name: "Your Account Has Been Created!",
            exact: true
        });
    }

    /**
     * Checks whether the registration form is displayed.
     * @returns Promise<boolean> - true when the registration heading is visible
     */
    async isRegistrationPageDisplayed(): Promise<boolean> {
        try {
            await this.pageHeading().waitFor({ state: "visible" });
            return true;
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Completes the registration form and submits it.
     * @param customer - Dynamically generated customer details
     */
    async register(customer: CustomerRegistration): Promise<void> {
        await this.firstNameField.fill(customer.firstName);
        await this.lastNameField.fill(customer.lastName);
        await this.emailField.fill(customer.email);
        await this.telephoneField.fill(customer.telephone);
        await this.passwordField.fill(customer.password);
        await this.confirmPasswordField.fill(customer.password);
        await this.privacyPolicyCheckbox.check();
        await this.continueButton.click();
    }

    /**
     * Checks whether the account-created confirmation is displayed.
     * @returns Promise<boolean> - true when registration succeeded
     */
    async isAccountCreatedDisplayed(): Promise<boolean> {
        try {
            await this.createdHeading.waitFor({ state: "visible" });
            return true;
        } catch (error) {
            console.log(`Error checking registration confirmation: ${error}`);
            return false;
        }
    }

    private pageHeading(): Locator {
        return this.page.getByRole("heading", { name: "Register Account", exact: true });
    }
}
