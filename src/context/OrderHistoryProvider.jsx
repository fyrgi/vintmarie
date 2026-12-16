import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "../components/login/useAuth";
import { OrderHistoryContext } from "./OrderHistoryContext.js";
import {
  areOrdersEquivalent,
  isValidOrder,
  removePendingGuestOrder,
} from "../utils/orderStorage";
import { readStorageItemWithMigration } from "../utils/storageMigration";

const STORAGE_PREFIX = "vintmarie_orders_";
const LEGACY_STORAGE_PREFIX = "vitmarie_orders_";

function getStorageKey(userName) {
  return `${STORAGE_PREFIX}${encodeURIComponent(userName.toLowerCase())}`;
}

function readStoredOrders(storageKey) {
  try {
    const saved = readStorageItemWithMigration(
      storageKey,
      `${LEGACY_STORAGE_PREFIX}${storageKey.slice(STORAGE_PREFIX.length)}`,
    );

    if (!saved) {
      return { success: true, records: [] };
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return { success: false, records: [] };
    }

    return { success: true, records: parsed };
  } catch {
    return { success: false, records: [] };
  }
}

function getValidOrders(records) {
  const uniqueOrders = new Map();

  records
    .filter(isValidOrder)
    .forEach((order) => {
      if (!uniqueOrders.has(order.id)) {
        uniqueOrders.set(order.id, order);
      }
    });

  return [...uniqueOrders.values()].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
}

function createOrderSnapshot(order) {
  return {
    id: order.id,
    createdAt: order.createdAt,
    items: order.items.map((item) => ({
      productId: item.productId,
      title: item.title,
      image: item.image,
      size: {
        tagged: item.size.tagged,
        estimatedModern: item.size.estimatedModern,
      },
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    status: order.status,
  };
}

function getInitialState(storageKey) {
  if (!storageKey) {
    return {
      orders: [],
      storageError: null,
    };
  }

  const result = readStoredOrders(storageKey);

  if (!result.success) {
    return {
      orders: [],
      storageError:
        "Order history could not be read. Your saved data has not been changed.",
    };
  }

  return {
    orders: getValidOrders(result.records),
    storageError: null,
  };
}

function OrderHistoryStateProvider({ children, storageKey }) {
  const [initialState] = useState(() => getInitialState(storageKey));
  const [orders, setOrders] = useState(initialState.orders);
  const [storageError, setStorageError] = useState(
    initialState.storageError,
  );

  const refreshOrders = useCallback(() => {
    if (!storageKey) return;

    const result = readStoredOrders(storageKey);

    if (!result.success) {
      setStorageError(
        "Order history could not be read. Your saved data has not been changed.",
      );
      return;
    }

    setOrders(getValidOrders(result.records));
    setStorageError(null);
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey) return undefined;

    function handleStorage(event) {
      if (event.key === storageKey || event.key === null) {
        refreshOrders();
      }
    }

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, [storageKey, refreshOrders]);

  const addOrder = useCallback(
    (order) => {
      if (!storageKey) {
        return {
          success: false,
          message: "You must be logged in to save an order.",
        };
      }

      if (!isValidOrder(order)) {
        return {
          success: false,
          message: "The order information is invalid.",
        };
      }

      try {
        const stored = readStoredOrders(storageKey);

        if (!stored.success) {
          const message =
            "Existing order history could not be read safely.";

          setStorageError(message);

          return { success: false, message };
        }

        const orderSnapshot = createOrderSnapshot(order);
        const duplicate = stored.records.find(
          (existing) => existing?.id === order.id,
        );

        if (duplicate) {
          if (
            areOrdersEquivalent(
              createOrderSnapshot(duplicate),
              orderSnapshot,
            )
          ) {
            setOrders(getValidOrders(stored.records));
            setStorageError(null);
            return { success: true };
          }

          const message =
            "An order with this number already exists in your order history.";
          setStorageError(message);
          return { success: false, message };
        }

        const nextRecords = [
          ...stored.records,
          orderSnapshot,
        ];

        localStorage.setItem(
          storageKey,
          JSON.stringify(nextRecords),
        );

        setOrders(getValidOrders(nextRecords));
        setStorageError(null);

        return { success: true };
      } catch (error) {
        console.error("Could not save order history:", error);

        const message = "The order could not be saved.";

        setStorageError(message);

        return { success: false, message };
      }
    },
    [storageKey],
  );

  const claimPendingOrder = useCallback(
    (order) => {
      const result = addOrder(order);

      if (!result.success) {
        return result;
      }

      const cleanupResult = removePendingGuestOrder(order.id);

      if (!cleanupResult.success) {
        setStorageError(cleanupResult.message);
        return { success: true, warning: cleanupResult.message };
      }

      return { success: true };
    },
    [addOrder],
  );

  const getOrder = useCallback(
    (orderId) => orders.find((order) => order.id === orderId) ?? null,
    [orders],
  );

  const value = useMemo(
    () => ({
      orders,
      count: orders.length,
      addOrder,
      claimPendingOrder,
      getOrder,
      storageError,
      refreshOrders,
    }),
    [orders, addOrder, claimPendingOrder, getOrder, storageError, refreshOrders],
  );

  return (
    <OrderHistoryContext.Provider value={value}>
      {children}
    </OrderHistoryContext.Provider>
  );
}

export function OrderHistoryProvider({ children }) {
  const { user, isLoggedIn } = useAuth();

  const storageKey =
    isLoggedIn && user?.userName
      ? getStorageKey(user.userName)
      : null;

  return (
    <OrderHistoryStateProvider
      key={storageKey ?? "anonymous"}
      storageKey={storageKey}
    >
      {children}
    </OrderHistoryStateProvider>
  );
}
