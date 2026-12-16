import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({ meta: [
    { title: "Terms & Conditions | Ritzcraft Events and Productions LLP" },
    { name: "description", content: "Terms and conditions for the Ritzcraft website demo." },
    { property: "og:title", content: "Terms & Conditions | Ritzcraft" },
    { property: "og:description", content: "Read the Ritzcraft website terms and conditions." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <PolicyPage kind="terms" />,
});