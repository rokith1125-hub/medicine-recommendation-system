import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Activity, Brain, Shield, Stethoscope, Sparkles } from "lucide-react";
import { DnaHelix } from "@/components/DnaHelix";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediSense AI — Medicine Recommendation & Disease Prediction" },
      {
        name: "description",
        content:
          "MediSense AI uses a Python Scikit-learn model to predict diseases from symptoms and recommend medicines, precautions, and specialists.",
      },
      { property: "og:title", content: "MediSense AI — Medicine Recommendation System" },
      {
        property: "og:description",
        content:
          "Python + Scikit-learn disease prediction with medicine recommendations, built as a client-ready web product.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-8">
      {/* Hero / bento lead */}
      <section className="grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
        <div className="card-3d card-3d-hover animate-rise-in relative overflow-hidden p-8 lg:col-span-7 lg:row-span-2">
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5" />
              Python · Scikit-learn · Gaussian NB
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] md:text-6xl">
              Predict disease. <br />
              <span className="text-gradient">Get care guidance.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
              A machine-learning medicine recommendation system trained in Python and served in a polished, animated web experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/checker">
                <Button size="lg" className="rounded-full px-8 font-semibold text-primary-foreground" style={{ background: "var(--grad-hero)", boxShadow: "var(--glow-primary)" }}>
                  Start symptom check <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg" className="rounded-full px-6">
                  See features
                </Button>
              </Link>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-20 -top-20 opacity-40 blur-3xl lg:opacity-60">
            <div className="h-96 w-96 rounded-full bg-primary/30" />
          </div>
        </div>

        <div className="card-3d card-3d-hover animate-rise-in flex flex-col justify-center p-7 lg:col-span-5" style={{ animationDelay: "80ms" }}>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            <Brain className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold">40 symptom features</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The model encodes your selections the same way the training data was prepared, then ranks 16 possible conditions by probability.
          </p>
        </div>

        <div className="card-3d card-3d-hover animate-rise-in flex flex-col justify-center p-7 lg:col-span-5" style={{ animationDelay: "160ms" }}>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/20 text-accent">
            <Stethoscope className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold">Medicines & precautions</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Every result includes recommended medicines, practical precautions, and the right specialist to consult next.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { k: "40", v: "Symptom features" },
          { k: "16", v: "Diseases covered" },
          { k: "3", v: "ML models compared" },
        ].map((s) => (
          <div key={s.v} className="card-3d animate-rise-in p-6 text-center" style={{ animationDelay: "240ms" }}>
            <div className="text-3xl font-bold text-gradient">{s.k}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.v}</div>
          </div>
        ))}
      </section>

      {/* Visual + trust */}
      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="card-3d animate-rise-in flex min-h-[320px] items-center justify-center p-6" style={{ animationDelay: "320ms" }}>
          <DnaHelix />
        </div>
        <div className="card-3d card-3d-hover animate-rise-in p-8" style={{ animationDelay: "400ms" }}>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            <Shield className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold">Client-ready & privacy-first</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Inference runs in your browser. Optional sign-in lets you save a private prediction history protected by row-level security.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> No medical data sent to third parties</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Authenticated history with RLS</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Responsive 3D interface</li>
          </ul>
          <div className="mt-8">
            <Link to="/about">
              <Button variant="outline" className="rounded-full px-6">
                Read more about the project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-16">
        <div className="text-center">
          <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-bold">Trusted by early users</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              quote: "The clean interface and instant results make it a great way to demonstrate ML in healthcare.",
              name: "Dr. A. Sharma",
              role: "Health Tech Advisor",
            },
            {
              quote: "I love that predictions run in the browser. The privacy-first approach is exactly what this space needs.",
              name: "Priya N.",
              role: "Product Designer",
            },
            {
              quote: "A polished end-to-end project: Python model training, export, and a beautiful React frontend.",
              name: "Rohan K.",
              role: "Software Engineer",
            },
          ].map((t, i) => (
            <div
              key={t.name}
              className="card-3d card-3d-hover animate-rise-in p-6"
              style={{ animationDelay: `${(i + 5) * 80}ms` }}
            >
              <p className="text-sm leading-relaxed text-foreground">“{t.quote}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 font-display text-sm font-bold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-8 card-3d animate-rise-in p-10 text-center" style={{ animationDelay: "480ms" }}>
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
          <Activity className="h-7 w-7" />
        </div>
        <h2 className="mt-5 text-3xl font-bold">Ready to try the checker?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Select your symptoms, run the trained model, and get instant predictions with care recommendations.
        </p>
        <Link to="/checker" className="mt-7 inline-block">
          <Button size="lg" className="rounded-full px-10 font-semibold text-primary-foreground" style={{ background: "var(--grad-hero)", boxShadow: "var(--glow-primary)" }}>
            Launch symptom checker <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </section>

      <p className="mt-10 text-center text-xs text-muted-foreground">
        Educational project output — not a substitute for professional medical advice.
      </p>
    </main>
  );
}
