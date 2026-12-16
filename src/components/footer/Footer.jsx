import { Link } from "react-router";
import "./Footer.css";

export default function Footer() {

  return (
    <footer className="footer">
      {/* TERMS: footer links. Other pages (e.g. Policy, Contact) can be added
          here as more <li> items later. */}
      <nav className="footer__nav" aria-label="Footer">
        <ul className="footer__links">
          <li>
            <Link className="footer__link" to="/terms">
              Terms &amp; shipping
            </Link>
          </li>
        </ul>
      </nav>
      <p>© {new Date().getFullYear()} vintmarie. All rights reserved.</p>
    </footer>
  )
}
