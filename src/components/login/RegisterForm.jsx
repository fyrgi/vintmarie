import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "./useAuth";
import "./RegisterForm.css";

export default function RegisterForm() {
  const { register } = useAuth();

  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);

  function handleSubmit(event) {

    event.preventDefault();

    const result = register(userName, userPassword);

    if (result.success) {

      setErrorMessage("");
      setIsRegistered(true);
      setUserName("");
      setUserPassword("");
    } else {

      setIsRegistered(false);
      setErrorMessage(result.message);
    }
  }

  return (
    <form className="register-form" onSubmit={handleSubmit} noValidate>
      <div className="register-form__field form-field">
        <label className="form-label" htmlFor="register-userName">Username</label>
        <input
          className="form-input"
          id="register-userName"
          type="text"
          autoComplete="username"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          required
        />
      </div>

      <div className="register-form__field form-field">
        <label className="form-label" htmlFor="register-userPassword">Password</label>
        <input
          className="form-input"
          id="register-userPassword"
          type="password"
          autoComplete="new-password"
          value={userPassword}
          onChange={(event) => setUserPassword(event.target.value)}
          required
        />
      </div>

      {errorMessage && (
        <p className="register-form__message register-form__message--error alert alert--error" role="alert">
          {errorMessage}
        </p>
      )}

      {isRegistered && (
        <p className="register-form__message register-form__message--success alert alert--success" role="status">
          Your account has been created! You can now{" "}
          <Link to="/login">sign in</Link>.
        </p>
      )}
      <button type="submit" className="register-form__submit btn btn--primary">
        Create account
      </button>
    </form>
  );
}
