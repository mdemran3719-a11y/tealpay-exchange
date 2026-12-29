import { createFileRoute } from "@tanstack/react-router";

import { ComingSoon } from "@/components/app-shell";

export const Route = createFileRoute("/wallet")({
  head: () => ({
    meta: [
      { title: "Wallet — P2P Orders" },
      { name: "description", content: "Wallet screen of P2P Orders." },
      { property: "og:title", content: "Wallet — P2P Orders" },
      { property: "og:description", content: "Wallet screen of P2P Orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <ComingSoon title="Wallet" />,
});
