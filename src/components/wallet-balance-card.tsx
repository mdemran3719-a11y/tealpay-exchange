import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, CirclePlus, Lock, Wallet } from "lucide-react";
import { useState } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SAMPLE_WALLET, walletDisplay, type WalletCurrency } from "@/lib/wallet";

export function WalletBalanceCard() {
  const [currency, setCurrency] = useState<WalletCurrency>("USD");
  const shown = walletDisplay(currency);

  return (
    <section
      aria-label="Wallet Balance"
      className="glass-chip grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 rounded-[12px] px-[15px] pt-3 pb-3"
    >
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-[12px] leading-4 text-muted-foreground">
          <Wallet className="size-3.5 fill-gold/25 text-gold" strokeWidth={2} aria-hidden />
          Wallet Balance
        </p>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={`Wallet currency: ${currency}`}
            className="mt-0.5 flex items-baseline gap-1.5 rounded-md press outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="text-[27px] leading-8 font-extrabold tracking-tight tabular-nums">{shown.amount}</span>
            <span className="text-[16px] font-bold text-muted-foreground">{currency}</span>
            <ChevronDown className="size-4 self-center text-muted-foreground" strokeWidth={2} aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-28 rounded-xl">
            <DropdownMenuRadioGroup value={currency} onValueChange={(v) => setCurrency(v === "BDT" ? "BDT" : "USD")}>
              <DropdownMenuRadioItem value="USD">USD</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="BDT">BDT</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <p className="text-[11.5px] leading-4 text-muted-foreground">Balance: {shown.other}</p>
      </div>

      <div className="flex flex-col items-end">
        <p className="hold-badge flex items-center gap-1 rounded-[6px] px-1.5 text-[10.5px] leading-[18px] font-medium">
          <Lock className="size-2.5 fill-current" strokeWidth={2} aria-hidden />
          Hold: ${SAMPLE_WALLET.holdUsd.toFixed(2)}
        </p>
        <Link
          to="/wallet"
          className="mt-1 flex items-center text-[10px] leading-4 text-muted-foreground underline underline-offset-2 hover:text-foreground"
        >
          View <ChevronRight className="size-2.5" aria-hidden />
        </Link>
        <Link
          to="/wallet"
          className="glass-button mt-auto flex h-[23px] items-center gap-1.5 rounded-[8px] px-2.5 text-[12px] font-medium press hover:brightness-125"
        >
          <CirclePlus className="size-3.5" strokeWidth={1.75} aria-hidden />
          Add
        </Link>
      </div>
    </section>
  );
}
