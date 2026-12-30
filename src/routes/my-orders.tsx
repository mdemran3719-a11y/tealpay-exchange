import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Hourglass, Search, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";

import { NotificationBell } from "@/components/notification-bell";
import { OrderCard } from "@/components/order-card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { WalletBalanceCard } from "@/components/wallet-balance-card";
import {
  filterMyOrders,
  METHODS,
  ORDER_TABS,
  payMyOrder,
  useMyOrders,
  type MyOrder,
  type OrderTab,
} from "@/lib/my-orders";
import type { Method } from "@/lib/orders";
import { cn } from "@/lib/utils";

type MyOrdersSearch = { tab?: "all" | "completed" | "pending"; q?: string; method?: Method };

export const Route = createFileRoute("/my-orders")({
  // The Active tab is the default, so it stays out of the URL.
  validateSearch: (search: Record<string, unknown>): MyOrdersSearch => {
    const tab = search["tab"];
    const q = search["q"];
    const method = METHODS.find((m) => m === search["method"]);
    return {
      ...(tab === "all" || tab === "completed" || tab === "pending" ? { tab } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
      ...(method ? { method } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "My Order — P2P Orders" },
      { name: "description", content: "Your wallet balance and your active, pending and completed orders." },
      { property: "og:title", content: "My Order — P2P Orders" },
      { property: "og:description", content: "Your wallet balance and your active, pending and completed orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MyOrdersPage,
});

const chip = "glass-chip flex h-[30px] items-center gap-1.5 rounded-[9px] px-2.5 text-[13px]";

function OrderAction({ order }: { order: MyOrder }) {
  if (order.status === "active") {
    return (
      <button
        type="button"
        onClick={() => {
          payMyOrder(order.id);
          toast.success(`Order ${order.id} marked as paid`);
        }}
        className="gold-button -mr-1 press inline-flex h-[19px] items-center rounded-[9px] px-2.5 pt-px text-[11.5px] leading-none font-bold hover:brightness-110"
      >
        Pay Now
      </button>
    );
  }
  const done = order.status === "completed";
  const Icon = done ? Check : Hourglass;
  return (
    <span
      className={cn(
        "glass-chip -mr-1 inline-flex h-[19px] items-center gap-1 rounded-[9px] px-2.5 pt-px text-[11.5px] leading-none font-bold",
        done ? "text-success" : "text-muted-foreground",
      )}
    >
      <Icon className="size-3" strokeWidth={2.5} aria-hidden />
      {done ? "Completed" : "Pending"}
    </span>
  );
}

function MyOrdersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const tab: OrderTab = search.tab ?? "active";
  const orders = filterMyOrders(useMyOrders(), { tab, ...(search.q ? { q: search.q } : {}), ...(search.method ? { method: search.method } : {}) });

  const setMethod = (method?: Method) =>
    navigate({
      to: ".",
      search: (prev) => {
        const { method: _old, ...rest } = prev;
        return method ? { ...rest, method } : rest;
      },
      replace: true,
    });

  return (
    <>
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-[21px] leading-[30px] font-bold tracking-tight">My Order</h1>
        <NotificationBell />
      </header>

      <div className="mt-2.5 lg:max-w-md">
        <WalletBalanceCard />
      </div>

      <div className="mt-2.5 flex items-center gap-2.5">
        <label className={cn(chip, "w-[104px] text-muted-foreground transition-[width] duration-200 focus-within:w-44 focus-within:text-foreground")}>
          <Search className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
          <input
            type="search"
            aria-label="Search orders"
            placeholder="Search..."
            value={search.q ?? ""}
            onChange={(e) => {
              const q = e.target.value;
              void navigate({
                to: ".",
                search: (prev) => {
                  const { q: _old, ...rest } = prev;
                  return q ? { ...rest, q } : rest;
                },
                replace: true,
                viewTransition: false,
              });
            }}
            className="w-full min-w-0 bg-transparent text-foreground outline-hidden placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
        </label>

        <Popover>
          <PopoverTrigger className={cn(chip, "press hover:brightness-125", search.method && "!border-primary/50 text-primary")}>
            <SlidersHorizontal className="size-3.5" strokeWidth={2} aria-hidden />
            {search.method ?? "Filter"}
          </PopoverTrigger>
          <PopoverContent align="start" className="w-44 rounded-2xl p-2">
            <p className="px-2 py-1 text-xs text-muted-foreground">Method</p>
            <div className="flex flex-col" role="group" aria-label="Method">
              {[undefined, ...METHODS].map((m) => (
                <button
                  key={m ?? "all"}
                  type="button"
                  aria-pressed={search.method === m}
                  onClick={() => void setMethod(m)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-2 py-1.5 text-left text-sm hover:bg-accent",
                    search.method === m && "text-primary",
                  )}
                >
                  {m ?? "All methods"}
                  {search.method === m && <Check className="size-3.5" strokeWidth={2.5} aria-hidden />}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <nav className="mt-2.5 flex justify-between gap-2 lg:justify-start" aria-label="Order status">
        {ORDER_TABS.map(({ id, label }) => {
          const active = id === tab;
          return (
            <Link
              key={id}
              from={Route.fullPath}
              to="."
              search={(prev) => {
                const { tab: _old, ...rest } = prev;
                return id === "active" ? rest : { ...rest, tab: id };
              }}
              aria-current={active ? "true" : undefined}
              className={cn(
                "flex h-[30px] items-center rounded-[10px] px-3 text-[13px] press",
                active
                  ? "toggle-active toggle-thumb border border-primary/70 font-medium text-foreground"
                  : "glass-chip text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <section className="order-list mt-2.5 grid gap-1.5 md:grid-cols-2 xl:grid-cols-3" aria-label={`${tab} orders`}>
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} mine action={<OrderAction order={order} />} />
        ))}
        {orders.length === 0 && (
          <p className="glass-card col-span-full rounded-[11px] p-5 text-center text-sm text-muted-foreground">
            No orders here.
          </p>
        )}
      </section>
    </>
  );
}
