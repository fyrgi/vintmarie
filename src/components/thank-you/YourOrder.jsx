import { formatPrice } from '../../utils/formatPrice';
import { getSalePrice } from '../../utils/getSalePrice';
import { getShipping } from '../../utils/shipping';
import CartItem from '../cart/CartItem';
import './YourOrder.css';

export default function YourOrder({ subtotal, items, customer }) {
  const shipping = getShipping(subtotal);

  const listItems = items.map(ci =>
    <CartItem
      key={ci.id}
      thumbnail={ci.thumbnail}
      title={ci.title}
      price={getSalePrice(ci)}
      size={ci.size.tagged}
    />
  )

  return (
    <section className="your-order">
      <h2>Your order</h2>
      <ul className="your-order__list">
        {listItems}
      </ul>
      <dl className="your-order__summary">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="your-order__total">
          <dt>Total paid</dt>
          <dd>{formatPrice(subtotal + shipping)}</dd>
        </div>
      </dl>
      <div className="your-order__delivery">
        <h3>Delivery details</h3>
        <dl className="your-order__details">
          <div>
            <dt>Name</dt>
            <dd>{customer.fullName}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>{customer.address}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>Pickup point near your address</dd>
          </div>
          <div>
            <dt>Estimated delivery</dt>
            <dd>Within 5 working days</dd>
          </div>
        </dl>
        <p className="your-order__note">* We'll email you the tracking number when your order ships.</p>
      </div>
    </section>
  )
}
