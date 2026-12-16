import { startTransition } from "react";
import "./Navbar.css";
const Logo = `${import.meta.env.BASE_URL}images/vintmarie-logo.webp`;
import { Link, NavLink, useNavigate } from "react-router";
import useMenuToggle from "./useMenuToggle";
import { useAuth } from "../login/useAuth";
import { useCart } from "../cart/CartContext";

export default function Navbar() {
  const { isLoggedIn: isSignedIn, logout } = useAuth();
  const navigate = useNavigate();
  const {
    isOpen: isMenuOpen,
    close: closeMenu,
    toggle: toggleMenu,
  } = useMenuToggle();

  function handleSignOut() {
    closeMenu();
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  const cart = useCart();
  const cartAmount = cart.length;

  const accountLink = isSignedIn ? (
    <>
      <Link to="/my-page" className="navbar__my-page" onClick={closeMenu}>
        My Page
      </Link>
      <button
        type="button"
        className="navbar__sign-out"
        onClick={handleSignOut}
      >
        Sign out
      </button>
    </>
  ) : (
    <Link to="/login" className="navbar__signin" onClick={closeMenu}>
      Sign in
    </Link>
  );

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo-link" onClick={closeMenu}>
        <img src={Logo} alt="Logo" className="navbar__logo" />
      </Link>

      <div
        id="primary-navigation"
        className={`navbar__links ${isMenuOpen ? "navbar__links--open" : ""}`}
      >
        <NavLink to="/" onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/products" onClick={closeMenu}>
          Products
        </NavLink>
        <NavLink to="/about" onClick={closeMenu}>
          About Us
        </NavLink>
        <NavLink to="/cart" onClick={closeMenu}>
          Cart ({cartAmount})
        </NavLink>
      </div>

      <div className="navbar__actions">
        {accountLink}
        <button
          type="button"
          className={`navbar__menu-button ${
            isMenuOpen ? "navbar__menu-button--open" : ""
          }`}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={toggleMenu}
        >
          <span className="navbar__menu-bar" aria-hidden="true" />
          <span className="navbar__menu-bar" aria-hidden="true" />
          <span className="navbar__menu-bar" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
