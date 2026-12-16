import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ritzcraft Events and Productions LLP | Extraordinary Experiences" },
    { name: "description", content: "Thoughtful event planning and production in Jalgaon, Maharashtra." },
    { property: "og:title", content: "Ritzcraft Events and Productions LLP" },
    { property: "og:description", content: "Creating extraordinary event experiences in Jalgaon, Maharashtra." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return <HomePage />;
}
