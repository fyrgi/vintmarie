import { Link } from "react-router";
import CartItem from "../../components/cart/CartItem";
import OrderSummary from "../../components/cart/OrderSummary";
import styles from "./Cart.module.css";

export default function Cart() {
  return (
    <main className={`${styles.page} container`}>
      <div className={styles.content}>
        <div className={styles.cartHeader}>
          <h1>Your cart (item count)</h1>
          <Link to='/products'>Continue shopping</Link>
          <div className={`${styles.notice} alert alert--info`}>
            <p>Notice: Items in your cart are not reserved until you pay.</p>
          </div>
        </div>
        <ul className={styles.cartList}>
          <CartItem />
        </ul>
      </div>
      <OrderSummary />
    </main>)
}
