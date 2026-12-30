import { Link } from "@tanstack/react-router";
import { ReceiptText, ShoppingBag, Store, Wallet, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const NAV: { to: "/" | "/my-orders" | "/merchant-orders" | "/wallet"; label: string; icon: LucideIcon }[] = [
  { to: "/", label: "Order", icon: ReceiptText },
  { to: "/my-orders", label: "My Order", icon: ShoppingBag },
  { to: "/merchant-orders", label: "Merchant Order", icon: Store },
  { to: "/wallet", label: "Wallet", icon: Wallet },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh lg:pl-60">
      {/* Desktop: side navigation */}
      <aside className="nav-bar nav-static-side fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-foreground/10 p-4 lg:flex">
        <p className="px-3 pt-2 pb-6 text-xl font-bold tracking-tight">P2P Orders</p>
        <nav className="flex flex-col gap-1" aria-label="Main">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true, includeSearch: false }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-muted-foreground transition hover:bg-foreground/5 hover:text-foreground"
              activeProps={{ className: "bg-primary/10 !text-primary [&_svg]:text-glow" }}
            >
              <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="mx-auto w-full max-w-md px-3.5 pt-2.5 pb-20 md:max-w-3xl lg:max-w-6xl lg:px-8 lg:pb-10">
        {children}
      </main>

      {/* Phone and tablet: bottom navigation */}
      <nav
        aria-label="Main"
        className="nav-bar nav-static fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.35fr_1fr] px-2 pt-2 pb-2.5">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true, includeSearch: false }}
              className="flex flex-col items-center gap-0.5 text-[10.5px] whitespace-nowrap text-muted-foreground press hover:text-foreground"
              activeProps={{ className: "!text-primary [&_svg]:text-glow" }}
            >
              <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden />
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

export function ComingSoon({ title }: { title: string }) {
  return (
    <>
      <h1 className="text-[28px] font-bold tracking-tight">{title}</h1>
      <div className="glass-card mt-5 rounded-2xl p-6 text-center text-sm text-muted-foreground">
        This screen is coming next.
      </div>
    </>
  );
}
