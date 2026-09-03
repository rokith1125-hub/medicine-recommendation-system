import { createFileRoute } from "@tanstack/react-router";
import { Brain, Shield, Zap, Stethoscope, Lock, Globe } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — MediSense AI" },
      { name: "description", content: "Explore the ML pipeline, privacy-first design, and real-time inference features behind MediSense AI." },
      { property: "og:title", content: "Features — MediSense AI" },
      { property: "og:description", content: "Explore the ML pipeline, privacy-first design, and real-time inference features." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/features" }],
  }),
  component: FeaturesPage,
});

const features = [
  {
    icon: Brain,
    title: "Scikit-learn model",
    description: "A Gaussian Naive Bayes classifier trained on 40 binary symptom features, exported from Python and run natively in the browser.",
  },
  {
    icon: Zap,
    title: "Instant inference",
    description: "No backend round-trip required. Predictions run client-side in milliseconds with confidence-ranked results.",
  },
  {
    icon: Stethoscope,
    title: "Care recommendations",
    description: "Each prediction includes suggested medicines, precautions, and the specialist you should consult.",
  },
  {
    icon: Shield,
    title: "Privacy-first",
    description: "Symptom selections are processed locally. Optional history is stored only when you sign in and choose to save.",
  },
  {
    icon: Lock,
    title: "Authenticated history",
    description: "Signed-in users can save and revisit past predictions, protected by row-level security in the database.",
  },
  {
    icon: Globe,
    title: "Responsive 3D UI",
    description: "A polished, animated interface that works on desktop and mobile, built with React and Tailwind CSS.",
  },
];

function FeaturesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-12">
      <section className="text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Capabilities
        </span>
        <h1 className="mt-5 text-4xl font-bold md:text-5xl">Built for accuracy & trust</h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          MediSense combines a Python ML pipeline with a modern web experience so users can explore predictions quickly and confidently.
        </p>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="card-3d card-3d-hover animate-rise-in p-7"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
