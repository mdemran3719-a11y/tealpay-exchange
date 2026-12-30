import { useSyncExternalStore } from "react";

import type { Method, Order } from "@/lib/orders";

export type OrderStatus = "active" | "pending" | "completed";
export type OrderTab = "all" | OrderStatus;
export type MyOrder = Order & { status: OrderStatus };

export const ORDER_TABS: { id: OrderTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
  { id: "pending", label: "Pending" },
];

export const METHODS: Method[] = ["bKash", "Nagad", "Rocket", "Upay"];

const mine = (id: number, method: Method, usd: number, status: OrderStatus): MyOrder => ({
  id,
  method,
  usd,
  side: "send",
  time: "15:00",
  status,
});

/** Sample orders shown until real data is connected. */
export const SAMPLE_MY_ORDERS: MyOrder[] = [
  mine(104876, "bKash", 5, "active"),
  mine(104875, "Nagad", 10, "active"),
  mine(104874, "Rocket", 20, "active"),
  mine(104873, "bKash", 15, "active"),
  mine(104872, "Nagad", 8, "active"),
  mine(104868, "Upay", 12, "pending"),
  mine(104866, "bKash", 30, "pending"),
  mine(104861, "Nagad", 25, "completed"),
  mine(104858, "Rocket", 6, "completed"),
  mine(104853, "bKash", 40, "completed"),
];

export type OrderFilter = { tab: OrderTab; q?: string; method?: Method };

/** The tab picks the status, the search matches the order number or method, the filter picks one method. */
export function filterMyOrders(orders: MyOrder[], { tab, q, method }: OrderFilter) {
  const needle = q?.trim().toLowerCase() ?? "";
  return orders.filter(
    (o) =>
      (tab === "all" || o.status === tab) &&
      (!method || o.method === method) &&
      (!needle || String(o.id).includes(needle) || o.method.toLowerCase().includes(needle)),
  );
}

/** Paying an active order moves it to pending until the payment is confirmed. */
export function payOrder(orders: MyOrder[], id: number): MyOrder[] {
  return orders.map((o) => (o.id === id && o.status === "active" ? { ...o, status: "pending" } : o));
}

// Sample state kept in memory in the browser, so it survives moving between pages.
let current = SAMPLE_MY_ORDERS;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function payMyOrder(id: number) {
  current = payOrder(current, id);
  listeners.forEach((l) => l());
}

export function useMyOrders() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => SAMPLE_MY_ORDERS,
  );
}
