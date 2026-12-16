import "./SaveDetails.css";
import { useState } from "react";
import { useAuth } from "../login/useAuth";
import { useOrderHistory } from "../../hooks/useOrderHistory";

export default function SaveDetails({
  isLoggedIn,
  onRetryClaim,
}) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const { register, login } = useAuth();
  const { storageError } = useOrderHistory();
  const [errorMessage, setErrorMessage] = useState("");
  const [mode, setMode] = useState("register");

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

    if (mode === "register") {
      const registerResult = register(userName, password);

      if (!registerResult.success) {
        setErrorMessage(registerResult.message);
        return;
      }
    }

    const loginResult = login(userName, password);

    if (loginResult.success) {
      setErrorMessage("");
    } else {
      setErrorMessage(loginResult.message);
      setPassword("");
    }
  }

  if (isLoggedIn) {
    return (
      <section className="save-details" aria-live="polite">
        <h2>
          {storageError
            ? "Order not saved yet"
            : "Saving your order"}
        </h2>
        <p className="save-details__text">
          {storageError
            ? storageError
            : "Adding this order to your account."}
        </p>
        {storageError && (
          <button
            type="button"
            className="save-details__button"
            onClick={onRetryClaim}
          >
            Try again
          </button>
        )}
      </section>
    );
  }

  return (
    <section className="save-details">
      <h2>Save this order to an account</h2>
      <p className="save-details__text">
        Sign in or create an account to add this order to your order history.
      </p>

      <form className="save-details__form" onSubmit={handleSubmit}>
        <div
          className="save-details__mode-switch"
          role="group"
          aria-label="Account action"
        >
          <button
            type="button"
            className={mode === "register" ? "is-active" : ""}
            aria-pressed={mode === "register"}
            onClick={() => {
              setMode("register");
              setErrorMessage("");
            }}
          >
            Create account
          </button>
          <button
            type="button"
            className={mode === "login" ? "is-active" : ""}
            aria-pressed={mode === "login"}
            onClick={() => {
              setMode("login");
              setErrorMessage("");
            }}
          >
            Sign in
          </button>
        </div>
        <label className="save-details__field">
          <span>Username</span>
          <input
            type="text"
            name="userName"
            autoComplete="username"
            value={userName}
            onChange={handleUserNameChange}
            required
          />
        </label>
        <label className="save-details__field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            autoComplete={
              mode === "register" ? "new-password" : "current-password"
            }
            value={password}
            onChange={handlePasswordChange}
            required
          />
        </label>
        {errorMessage && (
          <p className="save-details__message save-details__message--error" role="alert">
            {errorMessage}
          </p>
        )}
        <button type="submit" className="save-details__button">
          {mode === "register"
            ? "Create account and save order"
            : "Sign in and save order"}
        </button>
      </form>
    </section>
  );
}
