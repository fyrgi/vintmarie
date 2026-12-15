// Shipping rule for the whole shop: free from FREE_SHIPPING_FROM kr, otherwise SHIPPING_COST kr.
export const SHIPPING_COST = 49;
export const FREE_SHIPPING_FROM = 500;

// Returns the shipping cost for an order with the given subtotal.
export function getShipping(subtotal) {
  return subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
}
