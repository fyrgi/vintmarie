import styles from './OrderSummary.module.css';
export default function OrderSummary() {
  return (
    <section className={`${styles.orderSummary} card`}>
      <h2>Order summary</h2>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>Amount</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>Amount</dd>
        </div>
        <div className={styles.total}>
          <dt>Total</dt>
          <dd>Total amount</dd>
        </div>
      </dl>
      <button type="button" className={`${styles.checkoutButton} btn btn--primary`}>Checkout</button>
    </section>
  )
}
