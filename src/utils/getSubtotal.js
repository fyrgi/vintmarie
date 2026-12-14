import { getSalePrice } from './getSalePrice';

// Returns the sum of the sale prices (price after discount) of all products in the list.
export function getSubtotal(products) {
  return products
    .map(product => getSalePrice(product))
    .reduce((sum, current) => sum + current, 0);
}
