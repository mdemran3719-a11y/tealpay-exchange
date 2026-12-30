import { Bell } from "lucide-react";
import { useState } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const SAMPLE_NOTIFICATIONS = [
  { title: "New order available", text: "Order 104876 · bKash · $5" },
  { title: "Rate updated", text: "1 USD = 100 BDT" },
];

/** `square` gives the rounded-square bell of the My Order screen. */
export function NotificationBell({ square = false }: { square?: boolean }) {
  const [unread, setUnread] = useState(true);

  return (
    <Popover onOpenChange={(open) => open && setUnread(false)}>
      <PopoverTrigger
        aria-label="Notifications"
        className={cn(
          "glass-chip relative grid shrink-0 place-items-center press hover:brightness-125",
          square ? "size-[29px] rounded-[8px]" : "size-[30px] rounded-full",
        )}
      >
        <Bell className="size-4" strokeWidth={1.75} aria-hidden />
        {unread && (
          <span className="absolute top-[5px] right-[7px] size-1.5 rounded-full bg-primary shadow-[0_0_6px_var(--primary)]" />
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 rounded-2xl p-2">
        <p className="px-2 py-1 text-sm font-semibold">Notifications</p>
        <ul>
          {SAMPLE_NOTIFICATIONS.map((n) => (
            <li key={n.title} className="rounded-lg px-2 py-1.5">
              <p className="text-sm font-medium">{n.title}</p>
              <p className="text-xs text-muted-foreground">{n.text}</p>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
