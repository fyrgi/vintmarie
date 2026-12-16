import { formatPrice } from "../../utils/formatPrice";
import CartItem from "../cart/CartItem";
import "./YourOrder.css";

export default function YourOrder({ order }) {
  const listItems = order.items.map((item, index) => (
    <CartItem
      key={`${order.id}-${item.productId}-${index}`}
      thumbnail={item.image}
      title={item.title}
      price={item.unitPrice}
      size={item.size.tagged}
    />
  ));

  return (
    <section className="your-order">
      <h2>Your order</h2>
      <ul className="your-order__list">
        {listItems}
      </ul>
      <dl className="your-order__summary">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(order.subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>
            {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
          </dd>
        </div>
        <div className="your-order__total">
          <dt>Total paid</dt>
          <dd>{formatPrice(order.total)}</dd>
        </div>
      </dl>
      <div className="your-order__delivery">
        <h3>Delivery</h3>
        <p>Delivery details are not collected in this demo checkout.</p>
      </div>
    </section>
  );
}
