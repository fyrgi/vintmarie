import { Link } from "react-router";
import { product as productDb } from "../../data/products";
import ProductPrice from "../product-price/ProductPrice";
import { useFavorites } from "../../hooks/useFavorites";
import "./Favorites.css";

const allProducts = productDb.flatMap((group) => group.products);

export default function Favorites() {
  const { favoriteIds, removeFavorite } = useFavorites();

  const favoriteProducts = favoriteIds
    .map((id) => allProducts.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <section className="favorites" aria-labelledby="favorites-title">
      <h2 id="favorites-title">My favorites</h2>

      {favoriteProducts.length === 0 ? (
        <p className="favorites__empty">
          You haven't saved any favorites yet.
          Browse our products and select the heart icon to save items here.
        </p>
      ) : (
        <ul className="favorites__list">
          {favoriteProducts.map((item) => (
            <li className="favorites__item" key={item.id}>
              <Link
                className="favorites__product-link"
                to={`/products/${item.id}`}
              >
                <img
                  className="favorites__image"
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                />

                <span className="favorites__product-info">
                  <span className="favorites__title">{item.title}</span>
                  <ProductPrice
                    price={item.price}
                    discountPercentage={item.discountPercentage}
                    variant="card"
                  />
                </span>
              </Link>

              <button
                className="favorites__remove"
                type="button"
                onClick={() => removeFavorite(item.id)}
                aria-label={`Remove ${item.title} from favorites`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
