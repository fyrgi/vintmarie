// Formats a number as a Swedish price, for example 426.55 -> "426,55 kr".
const priceFormatter = new Intl.NumberFormat("sv-SE", {
  style: "currency",
  currency: "SEK",
});

export function formatPrice(amount) {
  return priceFormatter.format(amount);
}
