import { Check } from "lucide-react";

import { formatBdt, formatUsd, orderAmounts, type Order } from "@/lib/orders";
import { cn } from "@/lib/utils";

type Props = {
  order: Order;
  added: boolean;
  onAdd: (order: Order) => void;
};

/** Filled gold coin stack, as in the reference design. */
function CoinStack({ className }: { className?: string }) {
  const edge = "var(--gold-foreground)";
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden>
      {[13.5, 9.5, 5.5].map((y) => (
        <g key={y} fill="currentColor" stroke={edge} strokeWidth="0.9">
          <path d={`M1.5 ${y}v3c0 1.5 2.7 2.6 6 2.6s6-1.1 6-2.6v-3z`} />
          <ellipse cx="7.5" cy={y} rx="6" ry="2.6" />
        </g>
      ))}
      <circle cx="14" cy="14" r="5" fill="currentColor" stroke={edge} strokeWidth="1" />
      <path
        d="M15.6 12.4c-.4-.5-1-.7-1.6-.7-.9 0-1.6.5-1.6 1.2 0 1.6 3.2.7 3.2 2.3 0 .7-.7 1.2-1.6 1.2-.7 0-1.3-.3-1.7-.8M14 10.9v6.2"
        fill="none"
        stroke={edge}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
        <span className="price-pill -mr-1.5 ml-1 min-w-[50px] rounded-[10px] px-2 text-center text-[19px] leading-[22px] font-extrabold tracking-tight">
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
          <CoinStack className="size-[17px]" />
          {formatBdt(a.profitBdt)}
        </p>
        <button
          type="button"
          onClick={() => onAdd(order)}
          disabled={added}
          className={cn(
            "glass-chip -mr-1 press inline-flex h-5 items-center gap-1 rounded-[8px] px-2.5 text-[12.5px] font-bold hover:brightness-125",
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
