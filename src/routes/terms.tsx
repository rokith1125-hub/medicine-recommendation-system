import { createFileRoute } from "@tanstack/react-router";
import { FileText, AlertTriangle, Scale, HeartPulse } from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — MediSense AI" },
      { name: "description", content: "Terms of service for using the MediSense AI symptom checker and medicine recommendation system." },
      { property: "og:title", content: "Terms of Service — MediSense AI" },
      { property: "og:description", content: "Terms of service for using the MediSense AI symptom checker and medicine recommendation system." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

const sections = [
  {
    icon: FileText,
    title: "Acceptance of terms",
    body: "By using MediSense AI, you agree to these terms. The service is provided as an educational demonstration of a Python Scikit-learn machine-learning pipeline deployed to the web.",
  },
  {
    icon: HeartPulse,
    title: "Not medical advice",
    body: "MediSense AI does not provide medical advice, diagnosis, or treatment recommendations. The medicines and precautions shown are for educational context only. Always seek guidance from a licensed healthcare provider.",
  },
  {
    icon: AlertTriangle,
    title: "Use at your own risk",
    body: "You use this application at your own risk. We are not liable for any health decisions, actions, or outcomes based on predictions or recommendations displayed by the system.",
  },
  {
    icon: Scale,
    title: "Account responsibility",
    body: "If you create an account, you are responsible for keeping your credentials secure. You may save, view, and delete your own prediction history at any time.",
  },
];

function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-12">
      <div className="text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Legal
        </span>
        <h1 className="mt-5 text-4xl font-bold md:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-muted-foreground">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {sections.map((s) => (
          <div key={s.title} className="card-3d p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <s.icon className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold">{s.title}</h2>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-muted-foreground">
        For questions about these terms, please visit the <a href="/contact" className="text-primary hover:underline">contact page</a>.
      </p>
    </main>
  );
}
