import { inventoryPage } from "../page-objects/inventory";

describe("Product addition/removal to/from cart ", () => {
  const inventory = new inventoryPage();
  it("checking adding to cart", () => {
    inventory.productVisible;
    inventory.addingToCart;
  });
  it("removing the product", () => {
    inventory.cartContainsProduct;
    inventory.removingProduct;
    inventory.cartEmpty;
  });
});
