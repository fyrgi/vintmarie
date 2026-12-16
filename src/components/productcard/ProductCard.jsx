import { useEffect } from "react";
import "./productcard.css";
import { Link, useLocation, useNavigate } from "react-router";
import AddToCart from "../cart/AddToCart";
import { formatPrice } from "../../utils/formatPrice";
import { getSalePrice } from "../../utils/getSalePrice";
import { useAuth } from "../login/useAuth";
import { useFavorites } from "../../hooks/useFavorites";

export default function ProductCard({ product }) {
  const hasDiscount = product.discountPercentage > 0;
  const salePrice = getSalePrice(product);
  const { isLoggedIn } = useAuth();
  const { addFavorite, isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();

  const favorite = isFavorite(product.id);
  const pendingFavoriteProductId = location.state?.favoriteProductId;

  useEffect(() => {
    if (!isLoggedIn || pendingFavoriteProductId !== product.id) return;

    addFavorite(product.id);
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
    product.id,
  ]);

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
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card__link">
        <img
          className="product-card__image"
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
        />
      </Link>

      <button
        className={`product-card__favorite${favorite ? " is-active" : ""}`}
        type="button"
        onClick={handleFavoriteClick}
        aria-label={
          favorite
            ? `Remove ${product.title} from favorites`
            : `Add ${product.title} to favorites`
        }
        aria-pressed={favorite}
        title={favorite ? "Remove from favorites" : "Add to favorites"}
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
      </button>

      <div className="product-card__details">
        <Link to={`/products/${product.id}`} className="product-card__link">
          <h3 className="product-card__title">{product.title}</h3>
        </Link>
        {/*<p className="product-card__availability">
          {typeof product.stock === "number" && product.stock > 0
            ? `In stock (${product.stock})`
            : "Out of stock"}
        </p>*/}

        <p className="product-card__price">
          {hasDiscount && (
            <del className="product-card__old-price">
              {formatPrice(product.price)}
            </del>
          )}
          <span>{formatPrice(salePrice)}</span>
        </p>
        <AddToCart productId={product.id} stock={product.stock} />
      </div>
    </article>
  );
}
