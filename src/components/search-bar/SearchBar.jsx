
import styles from "./SearchBar.module.css";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search products...",
}) {
  return (
    <div className={styles.searchBar}>
      <label className={styles.label} htmlFor="product-search">
        Search products
      </label>

      <div className={styles.container}>
        <span className={styles.icon} aria-hidden="true">
          &#9906;
        </span>

        <input
          id="product-search"
          className={styles.input}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />

        {value && (
          <button
            className={styles.clearButton}
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
          >
            &times;
          </button>
        )}
      </div>
    </div>
  );
}
