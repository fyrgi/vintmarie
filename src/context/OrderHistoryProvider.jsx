import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "../components/login/useAuth";
import { OrderHistoryContext } from "./OrderHistoryContext.js";

const STORAGE_PREFIX = "vitmarie_orders_";
const TOTAL_TOLERANCE = 0.01;

function getStorageKey(userName) {
  return `${STORAGE_PREFIX}${encodeURIComponent(userName.toLowerCase())}`;
}

function isValidOrder(order) {
  if (!order || typeof order !== "object" || Array.isArray(order)) {
    return false;
  }

  if (
    typeof order.id !== "string" ||
    !order.id.trim() ||
    typeof order.createdAt !== "string" ||
    Number.isNaN(Date.parse(order.createdAt))
  ) {
    return false;
  }

  if (!Array.isArray(order.items) || order.items.length === 0) {
    return false;
  }

  const validItems = order.items.every((item) => (
    item &&
    typeof item === "object" &&
    !Array.isArray(item) &&
    Number.isSafeInteger(item.productId) &&
    item.productId > 0 &&
    typeof item.title === "string" &&
    item.title.trim().length > 0 &&
    typeof item.image === "string" &&
    item.size &&
    typeof item.size === "object" &&
    !Array.isArray(item.size) &&
    typeof item.size.tagged === "string" &&
    item.size.tagged.trim().length > 0 &&
    typeof item.size.estimatedModern === "string" &&
    item.size.estimatedModern.trim().length > 0 &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity > 0 &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice >= 0
  ));

  if (!validItems) return false;

  const itemSubtotal = order.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  if (
    !Number.isFinite(itemSubtotal) ||
    !Number.isFinite(order.subtotal) ||
    order.subtotal < 0 ||
    !Number.isFinite(order.shipping) ||
    order.shipping < 0 ||
    !Number.isFinite(order.total) ||
    order.total < 0 ||
    typeof order.status !== "string" ||
    !order.status.trim()
  ) {
    return false;
  }

  return (
    Math.abs(itemSubtotal - order.subtotal) <= TOTAL_TOLERANCE &&
    Math.abs(order.subtotal + order.shipping - order.total) <= TOTAL_TOLERANCE
  );
}

function readStoredOrders(storageKey) {
  try {
    const saved = localStorage.getItem(storageKey);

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

        const duplicate = stored.records.some(
          (existing) => existing?.id === order.id,
        );

        if (duplicate) {
          return {
            success: false,
            message: "This order has already been saved.",
          };
        }

        const orderSnapshot = createOrderSnapshot(order);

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

  const getOrder = useCallback(
    (orderId) => orders.find((order) => order.id === orderId) ?? null,
    [orders],
  );

  const value = useMemo(
    () => ({
      orders,
      count: orders.length,
      addOrder,
      getOrder,
      storageError,
      refreshOrders,
    }),
    [orders, addOrder, getOrder, storageError, refreshOrders],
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
