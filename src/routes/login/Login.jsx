import { Link } from "react-router";
import LoginForm from "../../components/login/LoginForm";
import { useAuth } from "../../components/login/useAuth";
import "./Login.css";

export default function Login() {
  const { user, isLoggedIn, logout } = useAuth();

  if (isLoggedIn) {
    return (
      <section className="login-page">
        <div className="login-page__card card">
          <h1 className="login-page__title">Sign in</h1>
          <p className="login-page__text">
            You are already signed in as <strong>{user.userName}</strong>.
          </p>
          <div className="login-page__actions">
            <Link to="/my-page" className="login-page__button btn btn--primary">
              Go to My Page
            </Link>
            <button
              type="button"
              className="login-page__button btn btn--secondary"
              onClick={logout}
            >
              Sign out
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="login-page">
      <div className="login-page__card card">
        <h1 className="login-page__title">Sign in</h1>
        <LoginForm />
        <p className="login-page__switch">
          No account yet? <Link to="/register">Create one here</Link>.
        </p>
      </div>
    </section>
  );
}
