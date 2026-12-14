import { useCart, useSetCart } from './CartContext';
import './AddToCart.css';

export default function AddToCart({ productId }) {
  const cart = useCart();
  const setCart = useSetCart();
  const addedtoCart = cart.includes(productId);

  function clickHandler(id) {
    setCart([...cart, id]);
  }

  return (
    <button
      className="product-details__add-to-cart"
      type="button"
      onClick={() => clickHandler(productId)}
      disabled={addedtoCart}
    >
      {addedtoCart ? "In your cart" : "Add to Cart"}
    </button>
  )
}
