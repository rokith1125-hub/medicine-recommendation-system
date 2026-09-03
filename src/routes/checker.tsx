import { createFileRoute } from "@tanstack/react-router";
import { CheckerPage } from "@/components/CheckerPage";

export const Route = createFileRoute("/checker")({
  head: () => ({
    meta: [
      { title: "Symptom Checker — MediSense AI" },
      { name: "description", content: "Select symptoms and get instant disease predictions with medicine recommendations from our trained Scikit-learn model." },
      { property: "og:title", content: "Symptom Checker — MediSense AI" },
      { property: "og:description", content: "Select symptoms and get instant disease predictions with medicine recommendations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/checker" }],
  }),
  component: CheckerPage,
});
