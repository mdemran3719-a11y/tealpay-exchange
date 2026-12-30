import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { NotificationBell } from "@/components/notification-bell";
import { OrderCard } from "@/components/order-card";
import { SAMPLE_ORDERS, type Order } from "@/lib/orders";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { mode?: "receive" } =>
    search["mode"] === "receive" ? { mode: "receive" } : {},
  head: () => ({
    meta: [
      { title: "Orders — P2P Orders" },
      { name: "description", content: "Browse send and receive orders for bKash, Nagad, Rocket and Upay." },
      { property: "og:title", content: "Orders — P2P Orders" },
      { property: "og:description", content: "Browse send and receive orders for bKash, Nagad, Rocket and Upay." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OrdersPage,
});

const toggleItem =
  "rounded-full px-3 text-[12.5px] leading-[22px] text-muted-foreground transition-colors duration-150 hover:text-foreground";
const toggleActive = "toggle-active toggle-thumb font-semibold !text-foreground";

function OrdersPage() {
  const { mode } = Route.useSearch();
  const side = mode === "receive" ? "receive" : "send";
  const [added, setAdded] = useState<number[]>([]);

  const orders = SAMPLE_ORDERS.filter((o) => o.side === side);

  const addOrder = (order: Order) => {
    setAdded((ids) => [...ids, order.id]);
    toast.success(`Order ${order.id} added`);
  };

  return (
    <>
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-[21px] leading-none font-bold tracking-tight">Orders</h1>
        <div className="glass-chip flex rounded-full p-[3px] !border-primary/40" role="group" aria-label="Order type">
          <Link to="/" search={{}} className={`${toggleItem} ${side === "send" ? toggleActive : ""}`} aria-current={side === "send" ? "true" : undefined}>
            Send
          </Link>
          <Link
            to="/"
            search={{ mode: "receive" }}
            className={`${toggleItem} ${side === "receive" ? toggleActive : ""}`}
            aria-current={side === "receive" ? "true" : undefined}
          >
            Receive
          </Link>
        </div>
        <NotificationBell />
      </header>

      <section className="order-list mt-2.5 grid gap-1.5 md:grid-cols-2 xl:grid-cols-3" aria-label={`${side} orders`}>
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            action={
              <button
                type="button"
                onClick={() => addOrder(order)}
                disabled={added.includes(order.id)}
                className={cn(
                  "glass-chip -mr-2 press inline-flex h-[19px] items-center gap-1 rounded-[9px] px-2.5 pt-px text-[11.5px] leading-none font-bold hover:brightness-125",
                  added.includes(order.id) && "text-primary hover:brightness-100",
                )}
              >
                {added.includes(order.id) ? (
                  <>
                    <Check className="size-3" strokeWidth={3} aria-hidden /> Added
                  </>
                ) : (
                  "Add Order"
                )}
              </button>
            }
          />
        ))}
      </section>
    </>
  );
}
