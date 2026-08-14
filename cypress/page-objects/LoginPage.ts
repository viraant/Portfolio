// cypress/page-objects/LoginPage.ts

export class LoginPage {
  // 1. Define Selectors (Elements)
  private usernameInput = "#user-name";
  private passwordInput = "#password";
  private loginButton = "#login-button";
  private errorMessage = '[data-test="error"]';

  // 2. Define Actions (Methods)
  visit() {
    cy.visit("/"); // Adjust URL to your test site
  }

  typeUsername(username: string) {
    cy.get(this.usernameInput).type(username);
  }

  typePassword(password: string) {
    cy.get(this.passwordInput).type(password);
  }

  clickLogin() {
    cy.get(this.loginButton).click();
  }

  // Combined helper method
  loginFlow(username: string, password: string) {
    this.typeUsername(username);
    this.typePassword(password);
    this.clickLogin();
  }

  getErrorMessage() {
    return cy.get(this.errorMessage);
  }
}
