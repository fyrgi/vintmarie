import HeroCarousel from "../../components/hero-carousel/HeroCarousel";
import ProductCard from "../../components/productcard/ProductCard";
import { product as productGroups } from "../../data/products";
import "./Home.css";
import { tagsToDisplay as tagsDb } from "./tagsToDisplay.js"

export default function Home() {

  const allProducts = productGroups.flatMap((group) => group.products);

  // Return the Homepage layput with 
  // as many sections as tagsToDisplay-rows with products > 0 are in the tagsToDisplay.js
  return (
    <main className="home">
      <h1 className="home__title">Vitmarie — curated vintage clothing</h1>
      <HeroCarousel />
      
      {
        // Display the products from the decided featured sections and limits. 
        tagsDb.map(({ tagName, displayName, limit }) => {
          const matchingProducts = allProducts.filter((product) =>
            product.tags.includes(tagName)
        );

        const productsToShow = limit == null ? matchingProducts : matchingProducts.slice(0, limit);
        if (productsToShow.length === 0) return null;
        const headingId = `${tagName}-products-heading`;

        return (
          <section
            key={tagName}
            className="home__products"
            aria-labelledby={headingId}
          >
            <h2 id={headingId}>{displayName}</h2>
            <div className="home__grid">
              {productsToShow.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        );
        })
      }

    </main>
  );
}
