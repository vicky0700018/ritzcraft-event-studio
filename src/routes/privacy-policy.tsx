import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [
    { title: "Privacy Policy | Ritzcraft Events and Productions LLP" },
    { name: "description", content: "Privacy information for the Ritzcraft website demo." },
    { property: "og:title", content: "Privacy Policy | Ritzcraft" },
    { property: "og:description", content: "Read the Ritzcraft website privacy information." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <PolicyPage kind="privacy" />,
});