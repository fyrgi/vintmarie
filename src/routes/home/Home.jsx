import HeroCarousel from "../../components/hero-carousel/HeroCarousel";
import ProductCard from "../../components/productcard/ProductCard";
import { product as productGroups } from "../../data/products";
import "./Home.css";

export default function Home() {
  const featuredProducts = productGroups
    .flatMap((featuredGroup) => featuredGroup.products)
    .filter((product) => product.tags.includes('featured'))
    .slice(0, 4); // Filter - show 4 of the products with featured tag

  return (
    <main className="home">
      <h1 className="home__title">Vitmarie — curated vintage clothing</h1>
      <HeroCarousel />
      <section
        className="home__products container"
        aria-labelledby="featured-products-heading"
      >
        <h2 id="featured-products-heading">Featured products</h2>
        <div className="home__grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
