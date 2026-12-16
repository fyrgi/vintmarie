export function getOnSaleProducts(products) {
  return products.filter((product) => product.discountPercentage > 0);
}
