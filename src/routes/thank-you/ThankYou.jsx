import CartItem from "../../components/cart/CartItem"
import { useLocation } from "react-router";
import { getSalePrice } from "../../utils/getSalePrice";

export default function ThankYou() {

  const location = useLocation();
  const items = location.state?.items ?? [];
  const orderNumber = location.state?.orderNumber;
  const isEmpty = !items || items.length === 0;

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
    <main className="thank-you-page">
      {isEmpty ? (
        <p className="thank-you-page__empty">We couldn't find your order.</p>
      ) : (
        <div className="thank-you-page__content">
          <div className="thank-you-page__header">
            <h1>Thank your for your order</h1>
            <p>Order number: {orderNumber}</p>
          </div>
          <ul className="thank-you-page__list">
            {listItems}
          </ul>
        </div>)}
    </main>)
}
