export type Method = "bKash" | "Nagad" | "Rocket" | "Upay";
export type Side = "send" | "receive";

export type Order = {
  id: number;
  method: Method;
  usd: number;
  side: Side;
  time: string;
};

/** Sample exchange rate: 1 USD = 100 BDT. */
export const BDT_PER_USD = 100;
/** Sample profit: 1% of the order amount. */
export const PROFIT_RATE = 0.01;

const round2 = (n: number) => Math.round(n * 100) / 100;

export function orderAmounts(usd: number) {
  const profitUsd = round2(usd * PROFIT_RATE);
  const receiveUsd = round2(usd + profitUsd);
  return {
    sendUsd: usd,
    sendBdt: Math.round(usd * BDT_PER_USD),
    receiveUsd,
    receiveBdt: Math.round(receiveUsd * BDT_PER_USD),
    profitUsd,
    profitBdt: Math.round(profitUsd * BDT_PER_USD),
  };
}

export function formatUsd(n: number) {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

export function formatBdt(n: number) {
  return `${n.toLocaleString("en-US")} BDT`;
}

const order = (id: number, method: Method, usd: number, side: Side): Order => ({
  id,
  method,
  usd,
  side,
  time: "15:00",
});

/** Sample orders shown until real data is connected. */
export const SAMPLE_ORDERS: Order[] = [
  order(104876, "bKash", 5, "send"),
  order(104875, "Nagad", 10, "send"),
  order(104874, "Rocket", 20, "send"),
  order(104873, "bKash", 15, "send"),
  order(104872, "Nagad", 8, "send"),
  order(104871, "Upay", 12, "send"),
  order(204531, "Nagad", 25, "receive"),
  order(204530, "bKash", 6, "receive"),
  order(204529, "Upay", 30, "receive"),
  order(204528, "Rocket", 18, "receive"),
  order(204527, "bKash", 50, "receive"),
  order(204526, "Nagad", 9, "receive"),
];
