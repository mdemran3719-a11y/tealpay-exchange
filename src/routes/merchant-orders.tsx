import { createFileRoute } from "@tanstack/react-router";

import { ComingSoon } from "@/components/app-shell";

export const Route = createFileRoute("/merchant-orders")({
  head: () => ({
    meta: [
      { title: "Merchant Order — P2P Orders" },
      { name: "description", content: "Merchant Order screen of P2P Orders." },
      { property: "og:title", content: "Merchant Order — P2P Orders" },
      { property: "og:description", content: "Merchant Order screen of P2P Orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <ComingSoon title="Merchant Order" />,
});
