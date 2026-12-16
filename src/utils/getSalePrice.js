// Returns the price after the discount
// If the product has no discount (discountPercentage is 0), the normal price is returned.
export function getSalePrice(product) {
  return product.price * (1 - product.discountPercentage / 100);
}
