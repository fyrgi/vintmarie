import { Link, useLocation } from "react-router";
import { getSubtotal } from "../../utils/getSubtotal";
import YourOrder from "../../components/thank-you/YourOrder";
import "./ThankYou.css";
import { useAuth } from "../../components/login/useAuth";

// Hardcoded customers until we have real customer data.
// loggedIn uses the same mock data as My Page.
const mockCustomers = {
  loggedIn: {
    fullName: "Alex Andersson",
    address: "Storgatan 12, 123 45 Stockholm",
  },
  guest: {
    fullName: "Guest user",
    address: "Nygatan 5, 231 42 Trelleborg",
  },
};

export default function ThankYou() {

  const location = useLocation();
  const items = location.state?.items ?? [];
  const orderNumber = location.state?.orderNumber;
  const isEmpty = !items || items.length === 0;
  const subtotal = getSubtotal(items);
  const { isLoggedIn } = useAuth();

  return (
    <main className="thank-you-page">
      {isEmpty ? (
        <div className="thank-you-page__empty">
          <p>We couldn't find your order.</p>
          <Link to="/products" className="thank-you-page__button">Continue shopping</Link>
        </div>
      ) : (
        <div className="thank-you-page__content">
          <div className="thank-you-page__header">
            <svg className="thank-you-page__icon" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
              <path d="M19 33 L28 42 L46 23" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h1>Thank you for your order!</h1>
            <p className="thank-you-page__order-number">Order number: {orderNumber}</p>
          </div>
          <YourOrder
            subtotal={subtotal}
            items={items}
            customer={isLoggedIn ? mockCustomers.loggedIn : mockCustomers.guest}
          />
          <Link to="/products" className="thank-you-page__button">Continue shopping</Link>
        </div>)}
    </main>)
}
