import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MediSense AI" },
      { name: "description", content: "Learn how MediSense AI was built with Python, Scikit-learn, and standard software development practices." },
      { property: "og:title", content: "About — MediSense AI" },
      { property: "og:description", content: "Learn how MediSense AI was built with Python, Scikit-learn, and standard SDLC practices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-12">
      <section className="text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          The project
        </span>
        <h1 className="mt-5 text-4xl font-bold md:text-5xl">About MediSense AI</h1>
      </section>

      <section className="mt-12 space-y-6 text-lg leading-relaxed text-muted-foreground">
        <p>
          MediSense AI is an end-to-end medicine recommendation system. It started as a Python machine-learning project following a standard software development lifecycle: requirements gathering, data loading, preprocessing, model training, evaluation, and deployment.
        </p>
        <p>
          The model is a Gaussian Naive Bayes classifier trained on 40 binary symptom features to predict 16 common diseases. After comparing Decision Tree, Random Forest, and Naive Bayes, the best-performing model was exported and re-implemented in TypeScript so predictions can run instantly in the browser.
        </p>
        <p>
          The web interface is built with TanStack Start, React, and Tailwind CSS. It pairs the ML engine with a clean, animated 3D UI and optional user accounts so predictions can be saved privately.
        </p>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          { k: "40", v: "Symptom features" },
          { k: "16", v: "Predicted diseases" },
          { k: "3", v: "ML models compared" },
        ].map((s) => (
          <div key={s.v} className="card-3d p-6 text-center">
            <div className="text-3xl font-bold text-gradient">{s.k}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.v}</div>
          </div>
        ))}
      </section>

      <div className="mt-12 text-center">
        <Link
          to="/checker"
          className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Try the checker
        </Link>
      </div>
    </main>
  );
}
