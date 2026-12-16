import { useContext } from "react";
import { OrderHistoryContext } from "../context/OrderHistoryContext.js";

export function useOrderHistory() {
  const context = useContext(OrderHistoryContext);

  if (context === null) {
    throw new Error(
      "useOrderHistory must be used within an OrderHistoryProvider.",
    );
  }

  return context;
}
