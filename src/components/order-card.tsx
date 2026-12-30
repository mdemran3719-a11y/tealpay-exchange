import { Clock } from "lucide-react";
import type { ReactNode } from "react";

import { formatBdt, formatUsd, orderAmounts, type Order } from "@/lib/orders";
import { cn } from "@/lib/utils";

type Props = {
  order: Order;
  /** The button or status shown at the bottom right. */
  action: ReactNode;
  /** My Order look: frosted header strip and a gold clock beside the time. */
  mine?: boolean;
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

export function OrderCard({ order, action, mine = false }: Props) {
  const a = orderAmounts(order.usd);
  const rows = [
    { label: "Send", usd: a.sendUsd, bdt: a.sendBdt, tone: "text-gold" },
    { label: "Receive", usd: a.receiveUsd, bdt: a.receiveBdt, tone: "text-sky" },
    { label: "Profit", usd: a.profitUsd, bdt: a.profitBdt, tone: "text-gold" },
  ];

  return (
    <article className="glass-card rounded-[11px] px-3 pt-1 pb-1">
      <header
        className={cn(
          "flex items-baseline gap-1.5",
          mine
            ? "-mx-2 mt-px mb-0.5 rounded-[8px] bg-foreground/[0.13] pl-2"
            : "border-b border-foreground/15 pb-[3px]",
        )}
      >
        <h2 className="text-[14px] leading-5 font-bold tracking-tight">Order</h2>
        <span className="text-[10px] text-muted-foreground">{order.id}</span>
        <span className="ml-1 text-[10px] text-muted-foreground">Method:</span>
        <span className="rounded-[3px] bg-tag px-1 text-[8.5px] leading-[12px] font-semibold text-tag-foreground">
          {order.method}
        </span>
        {mine ? (
          <span className="ml-auto flex items-center gap-1 self-center text-[11px] font-semibold text-gold tabular-nums">
            <Clock className="size-3.5" strokeWidth={2} aria-hidden />
            {order.time}
          </span>
        ) : (
          <span className="ml-auto text-[10px] text-muted-foreground">{order.time}</span>
        )}
        <span
          className={cn(
            "price-pill ml-1 rounded-[9px] px-2 text-center font-extrabold tracking-tight",
            mine ? "-my-px min-w-[44px] text-[18px] leading-[23px]" : "-mr-2 min-w-[46px] text-[17px] leading-5",
          )}
        >
          {formatUsd(order.usd)}
        </span>
      </header>

      <dl className="text-[10.5px] leading-[13px]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-foreground/15"
          >
            <dt>{row.label}</dt>
            <dd className="text-center tabular-nums">{formatUsd(row.usd)}</dd>
            <dd className={cn("text-right font-medium tabular-nums", row.tone)}>
              {formatBdt(row.bdt)}
            </dd>
          </div>
        ))}
      </dl>

      <footer className="mt-[3px] flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[11.5px] leading-[19px] font-bold text-gold">
          <CoinStack className="size-4" />
          {formatBdt(a.profitBdt)}
        </p>
        {action}
      </footer>
    </article>
  );
}
