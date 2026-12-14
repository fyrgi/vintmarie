import styles from './CartItem.module.css';
import productImage from '../../assets/products/dress-001.jpg';
export default function CartItem() {
  return (
    <li className={styles.cartItem}>
      <div className={styles.cardContent}>
        <img src={productImage} alt="Product name" />
        <div className={styles.cardCenter}>
          <h2 className={styles.name}>Product name</h2>
          <p>Size</p>
          <button type="button" className={styles.remove}>Remove</button>
        </div>
        <div className={styles.cardRight}>
          <p className={styles.price}>Price</p>
          <p>Qty 1</p>
        </div>
      </div>
    </li>
  )
}
