import { Bell } from "lucide-react";
import { useState } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const SAMPLE_NOTIFICATIONS = [
  { title: "New order available", text: "Order 104876 · bKash · $5" },
  { title: "Rate updated", text: "1 USD = 100 BDT" },
];

export function NotificationBell() {
  const [unread, setUnread] = useState(true);

  return (
    <Popover onOpenChange={(open) => open && setUnread(false)}>
      <PopoverTrigger
        aria-label="Notifications"
        className="glass-chip relative grid size-[34px] shrink-0 place-items-center rounded-full transition hover:brightness-125"
      >
        <Bell className="size-[18px]" strokeWidth={1.75} aria-hidden />
        {unread && (
          <span className="absolute top-1.5 right-2 size-[7px] rounded-full bg-primary shadow-[0_0_6px_var(--primary)]" />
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
