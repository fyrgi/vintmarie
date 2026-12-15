import { Link } from 'react-router';
import './SaveDetails.css';

export default function SaveDetails() {
  return (
    <section className="save-details">
      <h2>Save your details?</h2>
      <p className="save-details__text">
        Create an account to track this order, save favorites and check out faster next time.
      </p>

      <form className="save-details__form">
        <label className="save-details__field">
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" autoComplete="email" />
        </label>
        <label className="save-details__field">
          <span>Password</span>
          <input type="password" name="password" placeholder="Choose a password" autoComplete="new-password" />
        </label>
        <button type="button" className="save-details__button">Create account</button>
        <p className="save-details__optional">It's optional. Your order is already placed.</p>
      </form>

      <div className="save-details__help">
        <h3>Questions about your order?</h3>
        <p>
          <Link to="/about">FAQ</Link> · <Link to="/about#contact">Contact us</Link>
        </p>
      </div>
    </section>
  )
}
