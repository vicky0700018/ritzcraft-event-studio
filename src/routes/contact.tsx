import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/ritzcraft-pages";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Us | Ritzcraft Events and Productions LLP" },
    { name: "description", content: "Contact Ritzcraft Events and Productions LLP in Jalgaon, Maharashtra." },
    { property: "og:title", content: "Contact Ritzcraft" },
    { property: "og:description", content: "Tell Ritzcraft about your event enquiry." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});