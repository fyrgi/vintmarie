import './OrderSummary.css';
import { formatPrice } from '../../utils/formatPrice';

const SHIPPING_COST = 49;
const FREE_SHIPPING_FROM = 500;

export default function OrderSummary({ subtotal, onClick }) {
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;

  return (
    <section className="order-summary">
      <h2>Order summary</h2>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="order-summary__total">
          <dt>Total</dt>
          <dd>{formatPrice(subtotal + shipping)}</dd>
        </div>
      </dl>
      <p className="order-summary__note">
        Free shipping on orders of {FREE_SHIPPING_FROM} kr or more. Otherwise, shipping costs {SHIPPING_COST} kr.
      </p>
      <button type="button" className="order-summary__checkout" onClick={onClick}>Checkout</button>
    </section>
  )
}
