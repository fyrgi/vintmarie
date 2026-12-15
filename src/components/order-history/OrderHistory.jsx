import "./OrderHistory.css";
import { useOrderHistory } from "../../hooks/useOrderHistory.js";
import { formatPrice } from "../../utils/formatPrice";
import { useEffect } from "react";
import { useLocation } from "react-router";

function formatDate(date) {
  return new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(date));
}

function OrderHistory() {
  const {
    orders,
    count,
    storageError,
    refreshOrders,
    addOrder,
  } = useOrderHistory();

  const location = useLocation();
  const newOrder = location.state?.order;

  useEffect(() => {
    if (newOrder) {
      addOrder(newOrder);
    }
  }, [newOrder, addOrder]);

  return (
    <section className="order-history" aria-labelledby="order-history-title">
      <div className="order-history__header">
        <h2 id="order-history-title">Order History</h2>

        <span>
          {count} {count === 1 ? "order" : "orders"}
        </span>
      </div>

      {storageError ? (
        <div className="order-history__empty" role="alert">
          <p>{storageError}</p>

          <button type="button" onClick={refreshOrders}>
            Try again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <p className="order-history__empty">
          You have not placed any orders yet.
        </p>
      ) : (
        <div className="order-history__list">
          {orders.map((order) => (
            <article className="order-history__card" key={order.id}>
              <div className="order-history__details">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p>{formatDate(order.createdAt)}</p>
                </div>

                <span className="order-history__status">
                  {order.status}
                </span>
              </div>

              <div className="order-history__items">
                {order.items.map((item, index) => (
                  <div
                    className="order-history__item"
                    key={`${order.id}-${item.productId}-${index}`}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="order-history__image"
                      />
                    )}

                    <div className="order-history__item-info">
                      <h4>{item.title}</h4>

                      <p>Original size: {item.size.tagged}</p>

                      <p>
                        Estimated modern size: {item.size.estimatedModern}
                      </p>

                      <p>Quantity: {item.quantity}</p>

                      <p>Unit price: {formatPrice(item.unitPrice)}</p>
                    </div>

                    <strong>
                      {formatPrice(item.unitPrice * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="order-history__totals">
                <p>
                  <span>Subtotal</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </p>

                <p>
                  <span>Shipping</span>
                  <span>{formatPrice(order.shipping)}</span>
                </p>

                <p className="order-history__total">
                  <span>Total</span>
                  <strong>{formatPrice(order.total)}</strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default OrderHistory;
