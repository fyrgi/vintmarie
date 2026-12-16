import "./AboutUs.css";
import imageOne from "../../../assets/about-us/about-us-1.webp";
import imageTwo from "../../../assets/about-us/about-us-2.webp";

export default function AboutUs() {
  return (
    <section className="about-us">
      <div className="about-us__content container">
        <div className="about-us__info">
          <h2>About us</h2>
          <p>
            Vintmarie started with five friends, a shared love of old clothes and
            far too many weekends spent at flea markets. Today we search estate
            sales, attics and vintage fairs for garments that were made to last.
            Every piece is cleaned, mended by hand where needed and measured
            before it reaches our shop, so you know exactly what you get. We
            believe the most sustainable garment is the one that already
            exists, and that it deserves a new chapter.
          </p>
        </div>
        <div className="about-us__images">
          <img src={imageOne} alt="" />
          <img src={imageTwo} alt="" />
        </div>
      </div>
    </section>
  );
}
