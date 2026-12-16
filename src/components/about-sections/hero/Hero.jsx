import "./Hero.css";
import heroImage from "../../../assets/about-us/hero-1.webp";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content container">
        <img className="hero__image" src={heroImage} alt="" />
        <div className="hero__text">
          <h1>Vintage with a story</h1>
          <p className="hero__description">
            Hand-picked, carefully restored garments from past decades, 
            ready for a second life in your wardrobe.</p>
        </div>
      </div>
    </section>
  );
}
