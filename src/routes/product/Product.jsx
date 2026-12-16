
import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { useAuth } from "../../components/login/useAuth";
import { useFavorites } from "../../hooks/useFavorites";
import CategoriesSidebar from "../../components/categories-sidebar/CategoriesSidebar";
import ProductAccordion from "../../components/product-accordion/ProductAccordion";
import ProductGallery from "../../components/product-gallery/ProductGallery";
import ProductPrice from "../../components/product-price/ProductPrice";
import { product as productDb } from "../../data/products";
import AddToCart from "../../components/cart/AddToCart";
import NotFound from "../not-found/NotFound";
import "./Product.css";
import "../../styles/index.css";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn } = useAuth();
  const { addFavorite, isFavorite, toggleFavorite } = useFavorites();

  const productsList = productDb.flatMap((group) => group.products);
  const product = productsList.find((item) => item.id === Number(id));
  const productId = product?.id;
  const pendingFavoriteProductId = location.state?.favoriteProductId;

  useEffect(() => {
    if (
      !isLoggedIn ||
      productId === undefined ||
      pendingFavoriteProductId !== productId
    ) {
      return;
    }

    addFavorite(productId);
    navigate(`${location.pathname}${location.search}${location.hash}`, {
      replace: true,
      state: null,
    });
  }, [
    addFavorite,
    isLoggedIn,
    location.hash,
    location.pathname,
    location.search,
    navigate,
    pendingFavoriteProductId,
    productId,
  ]);

  function handleCategoryChange(category) {
    const destination =
      category === "all"
        ? "/products"
        : `/products?category=${encodeURIComponent(category)}`;

    navigate(destination);
  }

  // Display the shared 404 page when the requested product doesn't exist.
  if (!product) {
    return <NotFound />;
  }

  function handleFavoriteClick() {
    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          from: `${location.pathname}${location.search}`,
          favoriteProductId: product.id,
        },
      });
      return;
    }

    toggleFavorite(product.id);
  }

  const favorite = isFavorite(product.id);

  const categories = [
    ...new Set(productsList.map((item) => item.category)),
  ].sort();

  const categoryCounts = productsList.reduce(
    (counts, item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
      counts.all += 1;
      return counts;
    },
    { all: 0 },
  );

  const measurements = Object.entries(product.size?.measurementsCm ?? {});
  const careInstructions = product.materialsAndCare?.careInstructions ?? [];
  const era = product.era;

  return (
    <main className="product-layout">
      <div className="product-sidebar-slot">
        <CategoriesSidebar
          categories={categories}
          selectedCategory={product.category}
          categoryCounts={categoryCounts}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      <div className="product-gallery-slot">
        <ProductGallery images={product.images} title={product.title} />
      </div>

      <section
        className="product-details"
        aria-label={`${product.title} details`}
      >
        <header className="product-details__header">
          <div className="product-details__badges">
            {era && <span className="product-details__era">{era}</span>}
          </div>

          <h1 className="product-details__title">{product.title}</h1>

          <ProductPrice
            price={product.price}
            discountPercentage={product.discountPercentage}
          />

          <a
            className="product-details__price-note"
            href="#product-shipping"
          >
            VAT and shipping information
          </a>
        </header>

        <p className="product-details__availability">
          {product.stock > 0
            ? `Availability: In stock (${product.stock})`
            : "Availability: Out of stock"}
        </p>

        <div className="product-details__size">
          <div>
            <p className="product-details__label">Size</p>
            <p>
              Label size {product.size?.tagged ?? "—"} · Fits like{" "}
              {product.size?.estimatedModern ?? "—"}
            </p>
          </div>
          <a href="#product-measurements">Size guide</a>
        </div>

        <div className="product-details__actions">
          <AddToCart productId={product.id} stock={product.stock} />

          <button
            className={`product-details__favorite${favorite ? " is-active" : ""}`}
            type="button"
            onClick={handleFavoriteClick}
            aria-label={
              favorite
                ? `Remove ${product.title} from favorites`
                : `Add ${product.title} to favorites`
            }
            aria-pressed={favorite}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill={favorite ? "currentColor" : "none"}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20.8 8.6c0 4.1-8.8 10-8.8 10S3.2 12.7 3.2 8.6a4.2 4.2 0 0 1 7.5-2.6l1.3 1.5 1.3-1.5a4.2 4.2 0 0 1 7.5 2.6Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            {favorite ? "Remove from favorites" : "Add to favorites"}
          </button>
        </div>

        <p className="product-details__policies">
          <a href="#product-shipping">Delivery time</a>
          <span aria-hidden="true">·</span>
          <a href="#product-shipping">Return policy</a>
        </p>

        <div className="product-details__accordions">
          <ProductAccordion title="Description" defaultOpen>
            <p>{product.description}</p>
          </ProductAccordion>

          <ProductAccordion
            title="Measurements (cm)"
            id="product-measurements"
            defaultOpen
          >
            {measurements.length > 0 ? (
              <dl className="product-measurements">
                {measurements.map(([measurement, value]) => (
                  <div className="product-measurements__item" key={measurement}>
                    <dt>
                      {measurement.charAt(0).toUpperCase() +
                        measurement.slice(1)}
                    </dt>
                    <dd>{value} cm</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>Measurements are not available.</p>
            )}
          </ProductAccordion>

          <ProductAccordion title="Material & care">
            <p>
              {product.materialsAndCare?.materials ??
                "Material details are not available."}
            </p>

            {careInstructions.length > 0 && (
              <ul>
                {careInstructions.map((instruction) => (
                  <li key={instruction}>{instruction}</li>
                ))}
              </ul>
            )}
          </ProductAccordion>

          <ProductAccordion
            title="Shipping & returns"
            id="product-shipping"
          >
            <p>
              {product.shippingAndReturns?.shipping ??
                "Shipping details are not available."}
            </p>
            <p>
              {product.shippingAndReturns?.returns ??
                "Return details are not available."}
            </p>
          </ProductAccordion>
        </div>
      </section>
    </main>
  );
}
