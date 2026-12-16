import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "./useAuth";
import "./LoginForm.css";

export default function LoginForm() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();
  const redirectTo = location.state?.from ?? "/my-page";
  const favoriteProductId = location.state?.favoriteProductId;

  const [userName, setUserName] = useState(location.state?.userName ?? "");
  const [userPassword, setUserPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event) {
  
    event.preventDefault();

    const result = login(userName, userPassword);

    if (result.success) {
      navigate(redirectTo, {
        replace: true,
        state: Number.isSafeInteger(favoriteProductId)
          ? { favoriteProductId }
          : null,
      });
    } else {

      setErrorMessage(result.message);
      setUserPassword("");
    }
  }

  return (

    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <div className="login-form__field form-field">
        <label className="form-label" htmlFor="login-userName">Username</label>
        <input
          className="form-input"
          id="login-userName"
          type="text"
          autoComplete="username"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          required
        />
      </div>

      <div className="login-form__field form-field">
        <label className="form-label" htmlFor="login-userPassword">Password</label>
        <input
          className="form-input"
          id="login-userPassword"
          type="password"
          autoComplete="current-password"
          value={userPassword}
          onChange={(event) => setUserPassword(event.target.value)}
          required
        />
      </div>

      {errorMessage && (
        <p className="login-form__message login-form__message--error alert alert--error" role="alert">
          {errorMessage}
        </p>
      )}

      <button type="submit" className="login-form__submit btn btn--primary">
        Sign in
      </button>
    </form>
  );
}
