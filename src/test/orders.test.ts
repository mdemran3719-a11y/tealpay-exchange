import { describe, expect, it } from "vitest";

import { formatBdt, formatUsd, orderAmounts } from "@/lib/orders";

describe("order amounts", () => {
  it("a $5 order sends 500 BDT, receives $5.05 / 505 BDT, profit $0.05 / 5 BDT", () => {
    expect(orderAmounts(5)).toEqual({
      sendUsd: 5,
      sendBdt: 500,
      receiveUsd: 5.05,
      receiveBdt: 505,
      profitUsd: 0.05,
      profitBdt: 5,
    });
  });

  it("formats amounts like the order card", () => {
    expect(formatUsd(10)).toBe("$10");
    expect(formatUsd(10.1)).toBe("$10.10");
    expect(formatBdt(1010)).toBe("1,010 BDT");
  });
});
