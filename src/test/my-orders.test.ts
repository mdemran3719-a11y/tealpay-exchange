import { describe, expect, it } from "vitest";

import { filterMyOrders, payOrder, SAMPLE_MY_ORDERS } from "@/lib/my-orders";

describe("my orders", () => {
  it("each tab shows only orders of its status, All shows every order", () => {
    expect(filterMyOrders(SAMPLE_MY_ORDERS, { tab: "all" })).toHaveLength(SAMPLE_MY_ORDERS.length);
    for (const tab of ["active", "completed", "pending"] as const) {
      const list = filterMyOrders(SAMPLE_MY_ORDERS, { tab });
      expect(list.length).toBeGreaterThan(0);
      expect(list.every((o) => o.status === tab)).toBe(true);
    }
  });

  it("search matches the order number or the method, the filter keeps one method", () => {
    expect(filterMyOrders(SAMPLE_MY_ORDERS, { tab: "all", q: "104876" }).map((o) => o.id)).toEqual([104876]);
    expect(filterMyOrders(SAMPLE_MY_ORDERS, { tab: "active", q: "nagad" }).map((o) => o.id)).toEqual([104875, 104872]);
    expect(filterMyOrders(SAMPLE_MY_ORDERS, { tab: "active", method: "Rocket" }).map((o) => o.id)).toEqual([104874]);
  });

  it("Pay Now moves an active order to pending and leaves the others alone", () => {
    const after = payOrder(SAMPLE_MY_ORDERS, 104876);
    expect(after.find((o) => o.id === 104876)?.status).toBe("pending");
    expect(after.filter((o) => o.status === "active")).toHaveLength(4);
    expect(payOrder(after, 104861).find((o) => o.id === 104861)?.status).toBe("completed");
  });
});
