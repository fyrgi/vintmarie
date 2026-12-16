
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import CategoriesSidebar from "../../components/categories-sidebar/CategoriesSidebar";
import ProductCard from "../../components/productcard/ProductCard";
import SearchBar from "../../components/search-bar/SearchBar";
import { product } from "../../data/products";
import { getOnSaleProducts } from "../../utils/getOnSaleProducts";
import styles from "./Products.module.css";

function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getSearchableValues(item) {
  const measurements = Object.entries(
    item.size?.measurementsCm ?? {},
  ).flatMap(([measurement, value]) =>
    value == null ? [] : [measurement, value],
  );

  const salePrice =
    item.discountPercentage > 0
      ? item.price * (1 - item.discountPercentage / 100)
      : item.price;

  const priceFormatter = new Intl.NumberFormat("sv-SE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return [
    item.title,
    item.description,
    item.price,
    salePrice,
    priceFormatter.format(item.price),
    priceFormatter.format(salePrice),
    item.category,
    ...(item.tags ?? []),
    item.era,
    item.condition?.grade,
    item.condition?.note,
    item.size?.tagged,
    item.size?.estimatedModern,
    ...measurements,
  ]
    .filter((value) => value !== null && value !== undefined)
    .map(normalizeSearchText)
    .filter(Boolean);
}

function matchesSearch(item, searchTerms) {
  if (searchTerms.length === 0) {
    return true;
  }

  const searchableValues = getSearchableValues(item);
  const searchableText = searchableValues.join(" ");

  const exactTokens = new Set(
    searchableValues.flatMap((value) =>
      value.split(/[\s,./-]+/).filter(Boolean),
    ),
  );

  return searchTerms.every((term) => {
    // Single-character searches, such as size M, use whole-token matching.
    if (term.length === 1) {
      return exactTokens.has(term);
    }

    return searchableText.includes(term);
  });
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") ?? "all";
  const [searchQuery, setSearchQuery] = useState("");
  const showOnlyOnSale = searchParams.get("onSale") === "true";

  function handleCategoryChange(category) {
    const nextSearchParams = new URLSearchParams(searchParams);

    if (category === "all") {
      nextSearchParams.delete("category");
    } else {
      nextSearchParams.set("category", category);
    }

    setSearchParams(nextSearchParams);
  }

  function handleOnSaleChange(checked) {
    const nextSearchParams = new URLSearchParams(searchParams);

    if (checked) {
      nextSearchParams.set("onSale", "true");
    } else {
      nextSearchParams.delete("onSale");
    }

    setSearchParams(nextSearchParams);
  }

  const allProducts = useMemo(
    () => product.flatMap((group) => group.products),
    [],
  );

  const categoryCounts = useMemo(() => {
    return allProducts.reduce(
      (counts, item) => {
        counts[item.category] = (counts[item.category] || 0) + 1;
        counts.all += 1;
        return counts;
      },
      { all: 0 },
    );
  }, [allProducts]);

  const categories = useMemo(
    () =>
      Object.keys(categoryCounts)
        .filter((category) => category !== "all")
        .sort(),
    [categoryCounts],
  );

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "all";

  const normalizedSearchQuery = normalizeSearchText(searchQuery);

  const filteredProducts = useMemo(() => {
    const searchTerms = normalizedSearchQuery
      .split(/\s+/)
      .filter(Boolean);

    const categoryProducts = allProducts.filter(
      (item) =>
        activeCategory === "all" ||
        item.category === activeCategory,
    );
    const saleFilteredProducts = showOnlyOnSale
      ? getOnSaleProducts(categoryProducts)
      : categoryProducts;

    return saleFilteredProducts.filter((item) =>
      matchesSearch(item, searchTerms),
    );
  }, [allProducts, activeCategory, normalizedSearchQuery, showOnlyOnSale]);

  const emptyMessage = normalizedSearchQuery
    ? activeCategory === "all"
      ? "No products match your search."
      : "No products match your search in this category."
    : showOnlyOnSale
      ? activeCategory === "all"
        ? "No products are currently on sale."
        : "No products on sale in this category."
      : "No products found in this category.";

  return (
    <main className={`${styles.productsPage} container`}>
      <h1 className={styles.heading}>All Products</h1>

      <div className={styles.layout}>
        <CategoriesSidebar
          categories={categories}
          selectedCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          categoryCounts={categoryCounts}
          showOnlyOnSale={showOnlyOnSale}
          onShowOnlyOnSaleChange={handleOnSaleChange}
        />

        <section
          className={styles.productSection}
          aria-label="Product results"
        >
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by title, price, category, size..."
          />

          <div className={styles.resultsHeader}>
            <h2 className={styles.resultsTitle}>
              {showOnlyOnSale
                ? activeCategory === "all"
                  ? "On Sale"
                  : `On Sale — ${
                      activeCategory.charAt(0).toUpperCase() +
                      activeCategory.slice(1)
                    }`
                : activeCategory === "all"
                  ? "All Products"
                  : activeCategory.charAt(0).toUpperCase() +
                    activeCategory.slice(1)}
            </h2>

            <p className={styles.productCount} aria-live="polite">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          ) : (
            <p className={styles.emptyMessage}>
              {emptyMessage}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
