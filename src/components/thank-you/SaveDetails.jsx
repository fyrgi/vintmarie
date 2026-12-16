import { Link, useNavigate } from "react-router";
import "./SaveDetails.css";
import { useState } from "react";
import { useAuth } from "../login/useAuth";

export default function SaveDetails({ customer, order }) {
  const [userName, setUserName] = useState(customer.email);
  const [password, setPassword] = useState("");
  const { register, login } = useAuth();
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  // Hide the error as soon as the user starts fixing the form.
  function handleUserNameChange(e) {
    setUserName(e.target.value);
    setErrorMessage("");
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
    setErrorMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const regResult = register(userName, password);

    if (regResult.success) {
      setErrorMessage("");
      const logResult = login(userName, password);

      if (logResult.success) {

        navigate("/my-page/orders", {
          state: { order },
        });
      } else {
        setErrorMessage("Your account was created, but we couldn't log you in. Please log in.");
        setPassword("");
      }
    } else {
      setErrorMessage(regResult.message);
    }
  }

  return (
    <section className="save-details">
      <h2>Save your details?</h2>
      <p className="save-details__text">
        Create an account to track this order, save favorites and check out faster next time.
      </p>

      <form className="save-details__form" onSubmit={handleSubmit}>
        <label className="save-details__field">
          <span>User name</span>
          <input type="text" name="userName" placeholder="you@example.com" autoComplete="username" value={userName} onChange={handleUserNameChange} />
        </label>
        <label className="save-details__field">
          <span>Password</span>
          <input type="password" name="password" placeholder="Choose a password" autoComplete="new-password" value={password} onChange={handlePasswordChange} />
        </label>
        {errorMessage && (
          <p className="save-details__message save-details__message--error" role="alert">
            {errorMessage}
          </p>
        )}
        <button type="submit" className="save-details__button">Create account</button>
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
