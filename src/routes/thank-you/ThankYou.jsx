import { Link, useLocation, useParams } from "react-router";
import { getSubtotal } from "../../utils/getSubtotal";
import YourOrder from "../../components/thank-you/YourOrder";
import SaveDetails from "../../components/thank-you/SaveDetails";
import "./ThankYou.css";
import { useAuth } from "../../components/login/useAuth";
import NotFound from "../not-found/NotFound";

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
  const { orderNumber: orderNumberInUrl } = useParams();
  const { isLoggedIn } = useAuth();

  const items = location.state?.items ?? [];
  const orderNumber = location.state?.orderNumber;
  const subtotal = getSubtotal(items);

  // Show the shared 404 page when there is no order data for this address:
  // the page was opened directly, or the number in the address doesn't match the order.
  // (Orders are not saved yet, so an order can only be shown right after Checkout.)
  const orderExists = items.length > 0 && orderNumber === `VTM-${orderNumberInUrl}`;
  if (!orderExists) {
    return <NotFound />;
  }

  return (
    <main className="thank-you-page">
      <div className="thank-you-page__content">
        <div className="thank-you-page__header">
          <svg className="thank-you-page__icon" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M19 33 L28 42 L46 23" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1>Thank you for your order!</h1>
          <p className="thank-you-page__order-number">Order number: {orderNumber}</p>
        </div>
        <div className={`thank-you-page__columns ${isLoggedIn ? "thank-you-page__columns--single" : ""}`}>
          <YourOrder
            subtotal={subtotal}
            items={items}
            customer={isLoggedIn ? mockCustomers.loggedIn : mockCustomers.guest}
          />
          {!isLoggedIn && <SaveDetails />}
        </div>
        <Link to="/products" className="thank-you-page__button">Continue shopping</Link>
      </div>
    </main>)
}
