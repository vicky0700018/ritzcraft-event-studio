import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Us | Ritzcraft Events and Productions LLP" },
    { name: "description", content: "Meet Ritzcraft Events and Productions LLP, based in Jalgaon, Maharashtra." },
    { property: "og:title", content: "About Ritzcraft Events and Productions LLP" },
    { property: "og:description", content: "A creative event management company in Jalgaon, Maharashtra." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});