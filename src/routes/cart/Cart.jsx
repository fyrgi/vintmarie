import { Link, useNavigate } from "react-router";
import CartItem from "../../components/cart/CartItem";
import OrderSummary from "../../components/cart/OrderSummary";
import "./Cart.css";
import { useCart, useSetCart } from "../../components/cart/CartContext";
import { product } from "../../data/products";
import { getSalePrice } from "../../utils/getSalePrice";
import { getSubtotal } from "../../utils/getSubtotal";

export default function Cart() {
  const cart = useCart();
  const setCart = useSetCart();
  const products = product.flatMap((group) => group.products);
  const cartItems = cart
    .map(c => products.find(p => p.id === c))
    .filter(item => item !== undefined);
  function onRemove(id) {
    setCart(cart.filter(c => c !== id));
  }
  const listCartItems = cartItems.map(ci =>
    <CartItem
      key={ci.id}
      thumbnail={ci.thumbnail}
      title={ci.title}
      price={getSalePrice(ci)}
      size={ci.size.tagged}
      onRemove={() => onRemove(ci.id)}
    />
  )

  const isEmpty = cartItems.length === 0;
  const subtotal = getSubtotal(cartItems);

  const navigate = useNavigate();

  function onClick() {
    const orderNumber = Math.floor(Math.random() * 90000) + 10000;
    navigate(`/thank-you/${orderNumber}`, { state: { items: cartItems, orderNumber: `VTM-${orderNumber}` } });
    setCart([]);
  }

  return (
    <main className="cart-page">
      <div className="cart-page__content">
        <div className="cart-page__header">
          <h1>Your cart ({cartItems.length})</h1>
          <Link to='/products'>Continue shopping</Link>
          {!isEmpty && (
            <div className="cart-page__notice">
              <p>Notice: Items in your cart are not reserved until you pay.</p>
            </div>
          )}
        </div>
        {isEmpty ? (
          <p className="cart-page__empty">Your cart is empty.</p>
        ) : (
          <ul className="cart-page__list">
            {listCartItems}
          </ul>
        )}
      </div>
      {!isEmpty && <OrderSummary
        subtotal={subtotal}
        onClick={onClick}
      />}
    </main>)
}
