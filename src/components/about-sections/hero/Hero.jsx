import "./Hero.css";
import heroImage from "../../../assets/about-us/hero-1.webp";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content container">
        <img className="hero__image" src={heroImage} alt="" />
        <div className="hero__text">
          <h1>Hero lorem ipsum</h1>
          <p className="hero__description">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            Dignissimos tempora unde porro.
          </p>
        </div>
      </div>
    </section>
  );
}
