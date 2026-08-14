import { LoginPage } from "../page-objects/LoginPage";

describe("Login Functionality", () => {
  const loginPage = new LoginPage();

  // beforeEach(() => {
  //   loginPage.visit();
  // });

  it("should log in successfully with valid credentials", () => {
    loginPage.typeUsername("standard_user");
    loginPage.typePassword("secret_sauce");
    loginPage.clickLogin();

    // Assert that the user was redirected to the inventory page
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });
  it("should display an error message with invalid credentials", () => {
    loginPage.typeUsername("wrong_user");
    loginPage.typePassword("wrong_password");
    loginPage.clickLogin();

    loginPage.getErrorMessage().should("be.visible");
    loginPage
      .getErrorMessage()
      .should("contain.text", "Username and password do not match");
  });
});
