import { Link } from "react-router";
import "./HeroSlide.css";

export default function HeroSlide({
  eyebrow,
  title,
  subtitle,
  cta,
  href,
  image,
}) {
  return (
    <div className="hero-slide">
      <img
        className="hero-slide__image"
        src={image}
        alt=""
        aria-hidden="true"
      />
      <div className="hero-slide__overlay" />
      <div className="hero-slide__content container">
        {eyebrow && <p className="hero-slide__eyebrow">{eyebrow}</p>}
        <h2 className="hero-slide__title">{title}</h2>
        {subtitle && <p className="hero-slide__subtitle">{subtitle}</p>}
        {cta && href && (
          <Link className="hero-slide__cta btn btn--accent btn--pill" to={href}>
            {cta}
          </Link>
        )}
      </div>
    </div>
  );
}
