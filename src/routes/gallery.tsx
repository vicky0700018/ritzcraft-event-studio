import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Gallery | Ritzcraft Events and Productions LLP" },
    { name: "description", content: "Visual inspiration for celebrations, gatherings and live experiences." },
    { property: "og:title", content: "Gallery | Ritzcraft" },
    { property: "og:description", content: "An event inspiration gallery from Ritzcraft." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GalleryPage,
});