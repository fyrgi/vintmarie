import { readStorageItemWithMigration } from "./storageMigration";

const PENDING_ORDER_PREFIX = "vintmarie_pending_order_";
const LEGACY_PENDING_ORDER_PREFIX = "vitmarie_pending_order_";

export function isValidOrder(order) {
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
    Math.abs(itemSubtotal - order.subtotal) <= 0.01 &&
    Math.abs(order.subtotal + order.shipping - order.total) <= 0.01
  );
}

export function areOrdersEquivalent(first, second) {
  return (
    isValidOrder(first) &&
    isValidOrder(second) &&
    JSON.stringify(first) === JSON.stringify(second)
  );
}

function getPendingOrderKey(orderId) {
  return `${PENDING_ORDER_PREFIX}${encodeURIComponent(orderId)}`;
}

export function savePendingGuestOrder(order) {
  if (!isValidOrder(order)) {
    return {
      success: false,
      message: "The order information is invalid and could not be saved.",
    };
  }

  try {
    const key = getPendingOrderKey(order.id);
    const serializedOrder = JSON.stringify(order);
    const existing = readStorageItemWithMigration(
      key,
      `${LEGACY_PENDING_ORDER_PREFIX}${key.slice(PENDING_ORDER_PREFIX.length)}`,
    );

    if (existing !== null) {
      if (existing === serializedOrder) {
        return { success: true };
      }

      return {
        success: false,
        message: "This order number is already in use. Please try checkout again.",
      };
    }

    localStorage.setItem(key, serializedOrder);
    return { success: true };
  } catch (error) {
    console.error("Could not save pending guest order:", error);

    return {
      success: false,
      message: "The order could not be saved in this browser. Please try again.",
    };
  }
}

export function getPendingGuestOrder(orderId) {
  try {
    const key = getPendingOrderKey(orderId);
    const saved = readStorageItemWithMigration(
      key,
      `${LEGACY_PENDING_ORDER_PREFIX}${key.slice(PENDING_ORDER_PREFIX.length)}`,
    );

    if (!saved) {
      return { success: true, order: null };
    }

    const order = JSON.parse(saved);

    if (!isValidOrder(order) || order.id !== orderId) {
      return {
        success: false,
        order: null,
        message: "The saved order is invalid and cannot be displayed.",
      };
    }

    return { success: true, order };
  } catch (error) {
    console.error("Could not read pending guest order:", error);

    return {
      success: false,
      order: null,
      message: "The saved order could not be read from this browser.",
    };
  }
}

export function removePendingGuestOrder(orderId) {
  try {
    const key = getPendingOrderKey(orderId);
    localStorage.removeItem(key);
    localStorage.removeItem(
      `${LEGACY_PENDING_ORDER_PREFIX}${key.slice(PENDING_ORDER_PREFIX.length)}`,
    );
    return { success: true };
  } catch (error) {
    console.error("Could not remove pending guest order:", error);

    return {
      success: false,
      message: "The order was saved, but its temporary guest copy could not be removed.",
    };
  }
}
