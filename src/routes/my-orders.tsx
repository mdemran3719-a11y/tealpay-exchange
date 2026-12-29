import { createFileRoute } from "@tanstack/react-router";

import { ComingSoon } from "@/components/app-shell";

export const Route = createFileRoute("/my-orders")({
  head: () => ({
    meta: [
      { title: "My Order — P2P Orders" },
      { name: "description", content: "My Order screen of P2P Orders." },
      { property: "og:title", content: "My Order — P2P Orders" },
      { property: "og:description", content: "My Order screen of P2P Orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <ComingSoon title="My Order" />,
});
