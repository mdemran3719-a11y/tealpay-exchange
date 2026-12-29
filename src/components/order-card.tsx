import { Check, Coins } from "lucide-react";

import { formatBdt, formatUsd, orderAmounts, type Order } from "@/lib/orders";
import { cn } from "@/lib/utils";

type Props = {
  order: Order;
  added: boolean;
  onAdd: (order: Order) => void;
};

export function OrderCard({ order, added, onAdd }: Props) {
  const a = orderAmounts(order.usd);
  const rows = [
    { label: "Send", usd: a.sendUsd, bdt: a.sendBdt, tone: "text-gold" },
    { label: "Receive", usd: a.receiveUsd, bdt: a.receiveBdt, tone: "text-sky" },
    { label: "Profit", usd: a.profitUsd, bdt: a.profitBdt, tone: "text-gold" },
  ];

  return (
    <article className="glass-card rounded-2xl px-3 pt-0.5 pb-[3px]">
      <header className="flex items-center gap-1.5 border-b border-foreground/10 pb-0.5">
        <h2 className="text-[15px] leading-5 font-bold tracking-tight">Order</h2>
        <span className="mt-px text-[11px] text-muted-foreground">{order.id}</span>
        <span className="mt-px ml-1 text-[11px] text-muted-foreground">Method:</span>
        <span className="mt-0.5 rounded-[3px] bg-tag px-1 text-[9px] leading-[13px] font-semibold text-tag-foreground">
          {order.method}
        </span>
        <span className="mt-px ml-auto text-[11px] text-muted-foreground">{order.time}</span>
        <span className="price-pill -mr-2 ml-1 min-w-[46px] rounded-[9px] px-2 text-center text-[17px] leading-[19px] font-extrabold tracking-tight">
          {formatUsd(order.usd)}
        </span>
      </header>

      <dl className="text-[12px] leading-[12px]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-foreground/10 py-px last:border-b-0"
          >
            <dt>{row.label}</dt>
            <dd className="text-center tabular-nums">{formatUsd(row.usd)}</dd>
            <dd className={cn("text-right font-medium tabular-nums", row.tone)}>
              {formatBdt(row.bdt)}
            </dd>
          </div>
        ))}
      </dl>

      <footer className="mt-0.5 flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[12.5px] leading-5 font-bold text-gold">
          <Coins className="size-[15px]" strokeWidth={2.25} aria-hidden />
          {formatBdt(a.profitBdt)}
        </p>
        <button
          type="button"
          onClick={() => onAdd(order)}
          disabled={added}
          className={cn(
            "glass-chip -mr-1.5 press inline-flex h-5 items-center gap-1 rounded-[8px] px-2.5 text-[12.5px] font-bold hover:brightness-125",
            added && "text-primary hover:brightness-100",
          )}
        >
          {added ? (
            <>
              <Check className="size-3.5" strokeWidth={3} aria-hidden /> Added
            </>
          ) : (
            "Add Order"
          )}
        </button>
      </footer>
    </article>
  );
}
