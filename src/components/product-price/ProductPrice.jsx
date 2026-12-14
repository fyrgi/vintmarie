import DiscountBadge from "../discount-badge/DiscountBadge";
import "./ProductPrice.css";

const priceFormatter = new Intl.NumberFormat("sv-SE", {
  style: "currency",
  currency: "SEK",
});

export default function ProductPrice({
  price,
  discountPercentage = 0,
  variant = "detail",
}) {
  const hasDiscount = discountPercentage > 0;
  const currentPrice = hasDiscount
    ? price * (1 - discountPercentage / 100)
    : price;

  return (
    <div className={`product-price product-price--${variant}`}>
      <DiscountBadge discountPercentage={discountPercentage} />
      <div className="product-price__amounts">
        {hasDiscount && (
          <del className="product-price__original">
            {priceFormatter.format(price)}
          </del>
        )}
        <span
          className={`product-price__current ${
            hasDiscount ? "product-price__current--sale" : ""
          }`}
        >
          {priceFormatter.format(currentPrice)}
        </span>
      </div>
    </div>
  );
}
