export function readStorageItemWithMigration(key, legacyKey) {
  const saved = localStorage.getItem(key);
  if (saved !== null) return saved;

  const legacyValue = localStorage.getItem(legacyKey);
  if (legacyValue === null) return null;

  try {
    localStorage.setItem(key, legacyValue);
  } catch (error) {
    console.error("Could not migrate browser storage:", error);
  }

  return legacyValue;
}
