import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "../components/login/useAuth";
import { product as productDb } from "../data/products";
import { FavoritesContext } from "./FavoritesContext.js";
import { readStorageItemWithMigration } from "../utils/storageMigration";

const STORAGE_PREFIX = "vintmarie_favorites_";
const LEGACY_STORAGE_PREFIX = "vitmarie_favorites_";

const validProductIds = new Set(
  productDb.flatMap((group) => group.products).map((item) => item.id),
);

function getStorageKey(userName) {
  return `${STORAGE_PREFIX}${encodeURIComponent(userName.toLowerCase())}`;
}

function readFavorites(storageKey) {
  if (!storageKey) return [];

  try {
    const saved = readStorageItemWithMigration(
      storageKey,
      `${LEGACY_STORAGE_PREFIX}${storageKey.slice(STORAGE_PREFIX.length)}`,
    );
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return [...new Set(
      parsed.filter(
        (id) => Number.isSafeInteger(id) && validProductIds.has(id),
      ),
    )];
  } catch {
    return [];
  }
}

function FavoritesStateProvider({ children, storageKey }) {
  const [favoriteIds, setFavoriteIds] = useState(
    () => readFavorites(storageKey),
  );

  // Listen for changes made by other tabs.
  useEffect(() => {
    if (!storageKey) return undefined;

    function handleStorage(event) {
      if (event.key === storageKey) {
        setFavoriteIds(readFavorites(storageKey));
      }
    }

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, [storageKey]);

  const updateFavorites = useCallback(
    (nextIds) => {
      // Anonymous visitors can read the empty context but cannot save favorites.
      if (!storageKey) return;

      const validatedIds = [...new Set(
        nextIds.filter(
          (id) => Number.isSafeInteger(id) && validProductIds.has(id),
        ),
      )];

      setFavoriteIds(validatedIds);

      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify(validatedIds),
        );
      } catch (error) {
        console.error("Could not save favorites:", error);
      }
    },
    [storageKey],
  );

  const addFavorite = useCallback(
    (productId) => {
      if (!validProductIds.has(productId)) return;
      if (favoriteIds.includes(productId)) return;

      updateFavorites([...favoriteIds, productId]);
    },
    [favoriteIds, updateFavorites],
  );

  const removeFavorite = useCallback(
    (productId) => {
      updateFavorites(
        favoriteIds.filter((id) => id !== productId),
      );
    },
    [favoriteIds, updateFavorites],
  );

  const toggleFavorite = useCallback(
    (productId) => {
      if (!validProductIds.has(productId)) return;

      const nextIds = favoriteIds.includes(productId)
        ? favoriteIds.filter((id) => id !== productId)
        : [...favoriteIds, productId];

      updateFavorites(nextIds);
    },
    [favoriteIds, updateFavorites],
  );

  const isFavorite = useCallback(
    (productId) => favoriteIds.includes(productId),
    [favoriteIds],
  );

  const value = useMemo(
    () => ({
      favoriteIds,
      count: favoriteIds.length,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      isFavorite,
    }),
    [
      favoriteIds,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      isFavorite,
    ],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function FavoritesProvider({ children }) {
  const { user, isLoggedIn } = useAuth();

  const storageKey =
    isLoggedIn && user?.userName
      ? getStorageKey(user.userName)
      : null;

  // A different key creates a fresh state owner for each account.
  return (
    <FavoritesStateProvider
      key={storageKey ?? "anonymous"}
      storageKey={storageKey}
    >
      {children}
    </FavoritesStateProvider>
  );
}
