import Carousel from "../carousel/Carousel";
import HeroSlide from "../hero-slide/HeroSlide";
import heroImage from "../../assets/hero-slides/new-season.webp";
import aboutImage from "../../assets/hero-slides/values-why.webp";
import dress1 from "../../assets/hero-slides/blue-sun-dress.webp";
import dress4 from "../../assets/hero-slides/yellow-dress-sale.webp";
import jacket1 from "../../assets/hero-slides/jacket-blazer.webp";

const defaultSlides = [
  {
    key: "brand",
    eyebrow: "New season · Pre-loved",
    title: "Curated vintage, one piece at a time",
    subtitle:
      "Hand-picked clothing with measurements, condition grades, and character.",
    cta: "Shop all pieces",
    href: "/products",
    image: heroImage,
  },
  {
    key: "featured",
    eyebrow: "Featured · 5% off",
    title: "Blue Tiered Sundress",
    subtitle: "449 kr · Size M · Condition A",
    cta: "Shop the dress",
    href: "/products/1",
    image: dress1,
  },
  {
    key: "sale",
    eyebrow: "Sale",
    title: "Up to 15% off selected pieces",
    subtitle: "A small edit of marked-down favourites — while they last.",
    cta: "Shop the sale",
    href: "/products?category=sale",
    image: dress4,
  },
  {
    key: "jackets",
    eyebrow: "The Blazer Edit",
    title: "Tailored jackets for every season",
    subtitle: "Navy, beige, cream, and brown — structured layers that last.",
    cta: "Shop jackets",
    href: "/products?category=jackets",
    image: jacket1,
  },
  {
    key: "values",
    eyebrow: "Why Vitmarie",
    title: "Secondhand, first choice",
    subtitle:
      "One-of-a-kind pieces, honestly graded and measured. 14-day returns.",
    cta: "How it works",
    href: "/about",
    image: aboutImage,
  },
];

export default function HeroCarousel({
  slides = defaultSlides,
  autoPlayInterval = 5000,
}) {
  return (
    <Carousel
      slides={slides.map((slide) => (
        <HeroSlide key={slide.key} {...slide} />
      ))}
      autoPlayInterval={autoPlayInterval}
    />
  );
}
