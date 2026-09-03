import { createFileRoute } from "@tanstack/react-router";
import { Shield, Lock, Eye, Server } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — MediSense AI" },
      { name: "description", content: "How MediSense AI handles your data, predictions, and privacy." },
      { property: "og:title", content: "Privacy Policy — MediSense AI" },
      { property: "og:description", content: "How MediSense AI handles your data, predictions, and privacy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    icon: Eye,
    title: "What we collect",
    body: "Symptom selections and prediction results are processed locally in your browser. If you create an account and choose to save a result, only that result (disease, confidence, symptoms, medicines, precautions, and specialist) is stored in our database. We do not collect names, addresses, or payment information.",
  },
  {
    icon: Lock,
    title: "How we protect it",
    body: "Saved predictions are protected by Row Level Security (RLS), meaning each user can only read and delete their own records. Authentication is handled through Supabase's secure identity service with industry-standard encryption.",
  },
  {
    icon: Server,
    title: "Where data lives",
    body: "Authenticated history is stored in a managed PostgreSQL database. Inference itself runs entirely client-side using the exported model parameters, so your symptom selections are not sent to any third-party ML API.",
  },
  {
    icon: Shield,
    title: "Medical disclaimer",
    body: "MediSense AI is an educational project. Predictions are not a diagnosis and should not replace advice from a qualified healthcare professional. Always consult a doctor for medical concerns.",
  },
];

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-12">
      <div className="text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Legal
        </span>
        <h1 className="mt-5 text-4xl font-bold md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {sections.map((s) => (
          <div key={s.title} className="card-3d p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold">{s.title}</h2>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-muted-foreground">
        Questions? Reach out through the <a href="/contact" className="text-primary hover:underline">contact page</a>.
      </p>
    </main>
  );
}
