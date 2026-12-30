/** Sample wallet shown until real data is connected. */
export const SAMPLE_WALLET = { usd: 10, bdt: 60000, holdUsd: 2 };

export type WalletCurrency = "USD" | "BDT";

export function walletDisplay(currency: WalletCurrency, wallet = SAMPLE_WALLET) {
  const usd = `$${wallet.usd.toFixed(2)}`;
  const bdt = `৳${wallet.bdt}`;
  return currency === "USD"
    ? { amount: usd, other: `${bdt} BDT` }
    : { amount: bdt, other: `${usd} USD` };
}
