import { Link } from "react-router";
import CartItem from "../../components/cart/CartItem";
import OrderSummary from "../../components/cart/OrderSummary";
import "./Cart.css";
import { useCart, useSetCart } from "../../components/cart/CartContext";
import { product } from "../../data/products";
import { getSalePrice } from "../../utils/getSalePrice";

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
      onClick={() => onRemove(ci.id)}
    />
  )

  const isEmpty = cartItems.length === 0;
  const subtotal = cartItems
    .map(c => getSalePrice(c))
    .reduce((sum, current) => sum + current, 0);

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
      {!isEmpty && <OrderSummary subtotal={subtotal} />}
    </main>)
}
