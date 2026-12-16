import { createFileRoute } from "@tanstack/react-router";
import { EventsPage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [
    { title: "Our Events | Ritzcraft Events and Productions LLP" },
    { name: "description", content: "Browse illustrative event portfolio concepts from Ritzcraft." },
    { property: "og:title", content: "Our Events | Ritzcraft" },
    { property: "og:description", content: "Explore illustrative event concepts and categories." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EventsPage,
});