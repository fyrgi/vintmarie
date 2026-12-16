import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import YourOrder from "../../components/thank-you/YourOrder";
import SaveDetails from "../../components/thank-you/SaveDetails";
import { useAuth } from "../../components/login/useAuth";
import { useOrderHistory } from "../../hooks/useOrderHistory";
import {
  areOrdersEquivalent,
  getPendingGuestOrder,
} from "../../utils/orderStorage";
import NotFound from "../not-found/NotFound";
import "./ThankYou.css";

export default function ThankYou() {
  const { orderNumber: orderNumberInUrl } = useParams();
  const { isLoggedIn } = useAuth();
  const {
    claimPendingOrder,
    getOrder,
    storageError,
  } = useOrderHistory();
  const orderId = `VTM-${orderNumberInUrl}`;
  const pendingOrderResult = useMemo(
    () => getPendingGuestOrder(orderId),
    [orderId],
  );
  const pendingOrder = pendingOrderResult.success
    ? pendingOrderResult.order
    : null;
  const savedOrder = getOrder(orderId);
  const order = pendingOrder ?? savedOrder;
  const [claimRetry, setClaimRetry] = useState(0);

  useEffect(() => {
    if (!isLoggedIn || !pendingOrder) return;

    claimPendingOrder(pendingOrder);
  }, [claimPendingOrder, claimRetry, isLoggedIn, pendingOrder]);

  function handleRetryClaim() {
    setClaimRetry((retry) => retry + 1);
  }

  if (!order) {
    if (!pendingOrderResult.success) {
      return (
        <main className="thank-you-page">
          <div className="thank-you-page__content">
            <p className="thank-you-page__error" role="alert">
              {pendingOrderResult.message}
            </p>
            <Link to="/products" className="thank-you-page__button">
              Continue shopping
            </Link>
          </div>
        </main>
      );
    }

    return <NotFound />;
  }

  const isOrderSaved = Boolean(
    savedOrder &&
      (!pendingOrder || areOrdersEquivalent(savedOrder, pendingOrder)),
  );
  const showSaveDetails = Boolean(pendingOrder) && !isOrderSaved;

  return (
    <main className="thank-you-page">
      <div className="thank-you-page__content">
        <div className="thank-you-page__header">
          <svg
            className="thank-you-page__icon"
            viewBox="0 0 64 64"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="30"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M19 33 L28 42 L46 23"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h1>Thank you for your order!</h1>
          <p className="thank-you-page__order-number">
            Order number: {order.id}
          </p>
        </div>

        <div
          className={`thank-you-page__columns ${
            showSaveDetails ? "" : "thank-you-page__columns--single"
          }`}
        >
          <YourOrder order={order} />
          {showSaveDetails && (
            <SaveDetails
              isLoggedIn={isLoggedIn}
              onRetryClaim={handleRetryClaim}
            />
          )}
        </div>

        {isOrderSaved && isLoggedIn && (
          <p className="thank-you-page__saved" role="status">
            This order is saved to your order history.
          </p>
        )}
        {isOrderSaved && storageError && (
          <p className="thank-you-page__error" role="alert">
            {storageError}
          </p>
        )}

        <div className="thank-you-page__actions">
          {isOrderSaved && isLoggedIn && (
            <Link
              to="/my-page/orders"
              className="thank-you-page__button thank-you-page__button--secondary"
            >
              View order history
            </Link>
          )}
          <Link to="/products" className="thank-you-page__button">
            Continue shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
