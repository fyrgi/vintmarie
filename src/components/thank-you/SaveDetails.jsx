import { Link } from 'react-router';
import './SaveDetails.css';
import { useState } from 'react';

export default function SaveDetails({ customer }) {
  const [ userName, setUserName ] = useState(customer.email);
  const [ password, setPassword ] = useState('');
  return (
    <section className="save-details">
      <h2>Save your details?</h2>
      <p className="save-details__text">
        Create an account to track this order, save favorites and check out faster next time.
      </p>

      <form className="save-details__form">
        <label className="save-details__field">
          <span>User name</span>
          <input type="text" name="userName" placeholder="you@example.com" autoComplete="username" value={ userName } onChange={e => setUserName(e.target.value)}/>
        </label>
        <label className="save-details__field">
          <span>Password</span>
          <input type="password" name="password" placeholder="Choose a password" autoComplete="new-password" value={ password } onChange={e => setPassword(e.target.value)}/>
        </label>
        <button type="button" className="save-details__button">Create account</button>
        <p className="save-details__login">
          Already have an account? <Link to="/login" state={{ userName: customer.email }}>Log in</Link>
        </p>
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
