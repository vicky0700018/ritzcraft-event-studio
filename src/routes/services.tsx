import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Event Services | Ritzcraft Events and Productions LLP" },
    { name: "description", content: "Explore event planning and production services by Ritzcraft." },
    { property: "og:title", content: "Event Services | Ritzcraft" },
    { property: "og:description", content: "Event planning, celebrations, corporate gatherings and production." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ServicesPage,
});