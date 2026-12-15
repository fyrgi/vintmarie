import './CartItem.css';
import { formatPrice } from '../../utils/formatPrice';
export default function CartItem({ thumbnail, title, price, size, onRemove }) {

  return (
    <li className="cart-item">
      <div className="cart-item__content">
        <img src={thumbnail} alt={title} />
        <div className="cart-item__info">
          <h2 className="cart-item__name">{title}</h2>
          <p>Size: {size}</p>
          {onRemove && <button type="button" className="cart-item__remove" onClick={onRemove}>Remove</button>}
        </div>
        <div className="cart-item__details">
          <p className="cart-item__price">{formatPrice(price)}</p>
          <p>Qty 1</p>
        </div>
      </div>
    </li>
  )
}
