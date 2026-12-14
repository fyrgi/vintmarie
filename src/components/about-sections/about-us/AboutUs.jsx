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
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque
            aspernatur consectetur architecto nemo nisi quod repudiandae maxime
            expedita doloremque iste dolorem, sed laudantium. Velit expedita ad
            nam provident sunt, perferendis libero dolorum a voluptatum laborum
            accusantium ullam labore tempore veniam esse itaque at quia! Quis
            modi dolor eaque earum nobis?
          </p>
        </div>
        <img src={imageOne} alt="" />
        <img src={imageTwo} alt="" />
      </div>
    </section>
  );
}
