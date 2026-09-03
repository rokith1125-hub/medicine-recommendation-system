import { createFileRoute } from "@tanstack/react-router";
import { HelpCircle } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — MediSense AI" },
      { name: "description", content: "Frequently asked questions about MediSense AI's symptom checker, machine learning model, and privacy." },
      { property: "og:title", content: "FAQ — MediSense AI" },
      { property: "og:description", content: "Frequently asked questions about MediSense AI's symptom checker, machine learning model, and privacy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "How accurate is the prediction?",
    a: "The model is a Gaussian Naive Bayes classifier trained on a structured symptom-disease dataset. It ranks conditions by probability, but it is an educational tool and not a substitute for a doctor's diagnosis.",
  },
  {
    q: "Do I need an account to use the checker?",
    a: "No. The symptom checker works without signing in. Accounts are only needed if you want to save predictions to your private history.",
  },
  {
    q: "Is my medical data shared with third parties?",
    a: "No. Symptom selections are processed locally in your browser. If you save a prediction while signed in, it is stored in a secure database and protected by row-level security so only you can access it.",
  },
  {
    q: "What model powers the predictions?",
    a: "A Gaussian Naive Bayes model trained in Python with Scikit-learn. We compared Decision Tree, Random Forest, and Naive Bayes, then exported the best-performing model's parameters to run in the browser.",
  },
  {
    q: "Can I delete my prediction history?",
    a: "Yes. Signed-in users can view and delete individual predictions from the History page at any time.",
  },
  {
    q: "Is this a real medical product?",
    a: "MediSense AI is an educational and portfolio project. It demonstrates how a Python ML pipeline can be deployed as a polished web product, but it is not certified medical software.",
  },
];

function FaqPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-12">
      <div className="text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Support
        </span>
        <h1 className="mt-5 text-4xl font-bold md:text-5xl">Frequently asked questions</h1>
        <p className="mt-4 text-muted-foreground">
          Quick answers about the model, privacy, and how to use MediSense AI.
        </p>
      </div>

      <div className="mt-12 space-y-4">
        {faqs.map((f, i) => (
          <div key={i} className="card-3d p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <HelpCircle className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">{f.q}</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
