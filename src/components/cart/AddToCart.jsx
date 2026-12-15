import { useCart, useSetCart } from './CartContext';
import './AddToCart.css';

export default function AddToCart({ productId, stock }) {
  const cart = useCart();
  const setCart = useSetCart();
  const addedtoCart = cart.includes(productId);
  const outOfStock = typeof stock !== "number" || !Number.isFinite(stock) || stock <= 0;

  function clickHandler() {
    if (outOfStock || addedtoCart) return;
    setCart((currentCart) => currentCart.includes(productId) ? currentCart : [...currentCart, productId]);
  }

  return (
    <button className="product-details__add-to-cart" type="button" onClick={clickHandler} disabled={outOfStock || addedtoCart}>
      {outOfStock ? "Out of Stock" : addedtoCart ? "In your cart" : "Add to Cart"}
    </button>
  );
}
