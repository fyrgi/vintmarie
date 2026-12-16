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
    email: "alex.andersson@example.com",
    address: "Storgatan 12, 123 45 Stockholm",
  },
  guest: {
    fullName: "Guest user",
    email: "maja.lindqvist@example.com",
    address: "Nygatan 5, 231 42 Trelleborg",
  },
};

export default function ThankYou() {

  const location = useLocation();
  const { orderNumber: orderNumberInUrl } = useParams();
  const { isLoggedIn } = useAuth();

  const items = location.state?.items ?? [];
  const orderNumber = location.state?.orderNumber;
  const order = location.state?.order;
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
        {!isLoggedIn && (
          <div className="thank-you-page__notice" role="note">
            <p className="thank-you-page__notice-title">Want to see this order in your order history?</p>
            <p>
              Create your account in the <strong>Save your details</strong> section, or log in if you already have an account, <strong>before you leave this page</strong>.
              If you leave this page before you create an account or log in, the order can't be added to your account.
            </p>
            <p>
              If you already have an account and log in, your username must be the email used for this order
              ({mockCustomers.guest.email}). Otherwise it won't appear in your order history.
            </p>
            <p>
              Even if this order isn't saved to your order history, it's placed and will be processed as usual. We'll send the order confirmation to your email.
            </p>
            <Link to="/login" className="thank-you-page__notice-link" state={{ userName: mockCustomers.guest.email }}>Log in</Link>
          </div>
        )}
        <div className={`thank-you-page__columns ${isLoggedIn ? "thank-you-page__columns--single" : ""}`}>
          <YourOrder
            subtotal={subtotal}
            items={items}
            customer={isLoggedIn ? mockCustomers.loggedIn : mockCustomers.guest}
          />
          {!isLoggedIn && <SaveDetails 
          customer={mockCustomers.guest}
          order={order}
          />}
        </div>
        <div className="thank-you-page__actions">
          {isLoggedIn && (
            <Link to="/my-page/orders" className="thank-you-page__button thank-you-page__button--secondary">
              View order history
            </Link>
          )}
          <Link to="/products" className="thank-you-page__button">Continue shopping</Link>
        </div>
      </div>
    </main>)
}
