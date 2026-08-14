export class inventoryPage {
  // 1. Define Selectors (Elements)
  private backpack = "#item_4_title_link";
  private addToCart = "#add-to-cart-sauce-labs-backpack";
  private cartButton = '[data-test="shopping-cart-link"]';
  private removeButton = "#remove-sauce-labs-backpack";

  // 2. Define Actions (Methods)
  productVisible() {
    cy.get(this.backpack).should("be.visible");
  }
  addingToCart() {
    cy.get(this.addToCart).click();
  }
  cartContainsProduct() {
    cy.get(this.cartButton).should("contain", "1");
  }
  removingProduct() {
    cy.get(this.removeButton).click;
  }
  cartEmpty() {
    cy.get(this.cartButton).should("be.empty");
  }
}
