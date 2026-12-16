import "./DiscountBadge.css";

export default function DiscountBadge({ discountPercentage }) {
  if (!(discountPercentage > 0)) {
    return null;
  }

  return (
    <span className="discount-badge badge badge--accent">
      -{discountPercentage}%
    </span>
  );
}
