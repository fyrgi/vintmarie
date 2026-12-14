import { Link } from "react-router";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="not-found">
      <section
        className="not-found__content container container--narrow"
        aria-labelledby="not-found-title"
      >
        <p className="not-found__code">404</p>

        <h1 id="not-found-title">
          This page couldn't be found
        </h1>

        <p className="not-found__message">
          It looks like the page you're looking for doesn't
          exist or may have been moved.
        </p>

        <Link className="not-found__home-link btn btn--primary" to="/">
          Back to homepage
        </Link>
      </section>
    </main>
  );
}
