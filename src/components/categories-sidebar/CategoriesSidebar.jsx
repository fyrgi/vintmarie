
import styles from "./CategoriesSidebar.module.css";

export default function CategoriesSidebar({
  categories = [],
  selectedCategory = "all",
  onCategoryChange,
  categoryCounts = {},
  showOnlyOnSale = false,
  onShowOnlyOnSaleChange,
}) {
  const categoryOptions = [
    { id: "all", label: "All Products" },
    ...categories.map((category) => ({
      id: category,
      label: category.charAt(0).toUpperCase() + category.slice(1),
    })),
  ];

  return (
    <aside
      className={styles.sidebar}
      aria-label="Product categories"
    >
      <h2 className={styles.title}>Categories</h2>
      <nav aria-label="Filter products by category">
        <ul className={styles.list}>
          {categoryOptions.map((category) => (
            <li key={category.id}>
              <button
                type="button"
                className={`${styles.button} ${
                  selectedCategory === category.id
                    ? styles.active
                    : ""
                }`}
                aria-pressed={selectedCategory === category.id}
                aria-current={selectedCategory === category.id ? "true" : undefined}
                onClick={() => onCategoryChange?.(category.id)}
              >
                <span>{category.label}</span>

                {categoryCounts[category.id] !== undefined && (
                  <span className={styles.count}>
                    {categoryCounts[category.id]}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      {onShowOnlyOnSaleChange && (
        <label className={styles.saleFilter}>
          <input
            type="checkbox"
            checked={showOnlyOnSale}
            onChange={(event) =>
              onShowOnlyOnSaleChange(event.target.checked)
            }
          />
          <span>Show only on sale items</span>
        </label>
      )}
    </aside>
  );
}
