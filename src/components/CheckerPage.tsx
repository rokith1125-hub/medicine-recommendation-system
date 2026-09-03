import { useMemo, useState } from "react";
import { FEATURES, MODEL_NAME, predict, toVector, type Prediction } from "@/lib/predict";
import { REMEDIES } from "@/data/medicines";
import { DnaHelix } from "@/components/DnaHelix";
import { PillSpinner } from "@/components/PillSpinner";
import { SymptomChip } from "@/components/SymptomChip";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function CheckerPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [results, setResults] = useState<Prediction[] | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const { user } = useAuth();

  const toggle = (f: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(f) ? next.delete(f) : next.add(f);
      return next;
    });

  const run = () => {
    if (selected.size === 0) return;
    setAnalyzing(true);
    setResults(null);
    setTimeout(() => {
      setResults(predict(toVector(selected)).slice(0, 3));
      setAnalyzing(false);
    }, 900);
  };

  const top = results?.[0];
  const remedy = useMemo(() => (top ? REMEDIES[top.disease] : undefined), [top]);

  const savePrediction = async () => {
    if (!top || !remedy || !user) {
      toast.error("Sign in to save predictions.");
      return;
    }
    setSaving(true);
    const symptoms = Array.from(selected).map((s) => s.replace(/_/g, " "));
    const { error } = await supabase.from("predictions").insert({
      user_id: user.id,
      disease: top.disease,
      confidence: top.probability,
      symptoms,
      medicines: remedy.medicines,
      precautions: remedy.precautions,
      specialist: remedy.specialist,
    });
    setSaving(false);
    if (error) toast.error("Failed to save: " + error.message);
    else toast.success("Prediction saved to your history.");
  };

  return (
    <main className="relative mx-auto max-w-6xl px-5 pb-24 pt-10">
      {/* Hero */}
      <section className="scene-3d grid items-center gap-8 md:grid-cols-2">
        <div className="animate-rise-in">
          <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Python · Scikit-learn · {MODEL_NAME}
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            <span className="text-gradient">Symptom Checker</span>
          </h1>
          <p className="mt-5 max-w-lg text-muted-foreground">
            Select the symptoms you are experiencing and run the trained Gaussian Naive Bayes model for instant predictions and care recommendations.
          </p>
          <div className="mt-8 flex gap-4">
            {[
              { k: "40", v: "Symptom features" },
              { k: "16", v: "Diseases" },
              { k: "3", v: "Models compared" },
            ].map((s) => (
              <div key={s.v} className="card-3d card-3d-hover px-5 py-3">
                <div className="text-2xl font-bold text-primary">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="animate-float-3d">
          <DnaHelix />
        </div>
      </section>

      {/* Symptom picker */}
      <section className="scene-3d mt-16">
        <h2 className="text-2xl font-semibold">Select your symptoms</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {selected.size} selected — the feature vector is encoded exactly like the training data.
        </p>
        <div className="card-3d mt-6 flex flex-wrap gap-3 p-6" style={{ transformStyle: "preserve-3d" }}>
          {FEATURES.map((f) => (
            <SymptomChip key={f} feature={f} active={selected.has(f)} onToggle={toggle} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button
            onClick={run}
            disabled={selected.size === 0}
            className="rounded-full px-8 py-3 font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-1 disabled:opacity-40"
            style={{ background: "var(--grad-hero)", boxShadow: "var(--glow-primary)" }}
          >
            Run prediction
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSelected(new Set());
              setResults(null);
            }}
            className="rounded-full px-6 py-3"
          >
            Reset
          </Button>
        </div>
      </section>

      {/* Results */}
      {analyzing && (
        <section className="mt-14 text-center">
          <PillSpinner />
          <p className="text-sm text-muted-foreground">Running inference on the trained model…</p>
        </section>
      )}

      {results && top && (
        <section className="scene-3d mt-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-semibold">Prediction results</h2>
            <Button
              onClick={savePrediction}
              disabled={saving}
              variant="secondary"
              className="rounded-full"
            >
              {saving ? "Saving…" : "Save to history"}
            </Button>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div className="card-3d card-3d-hover animate-rise-in p-8">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Most probable condition
              </div>
              <div className="mt-2 text-4xl font-bold text-gradient">{top.disease}</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Confidence {(top.probability * 100).toFixed(1)}%
              </div>
              <div className="mt-8 space-y-4">
                {results.map((r, i) => (
                  <div key={r.disease} className="animate-rise-in" style={{ animationDelay: `${i * 90}ms` }}>
                    <div className="flex justify-between text-sm">
                      <span>{r.disease}</span>
                      <span className="text-muted-foreground">{(r.probability * 100).toFixed(1)}%</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${Math.max(r.probability * 100, 2)}%`, background: "var(--grad-hero)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {remedy && (
              <div className="card-3d card-3d-hover animate-rise-in p-8" style={{ animationDelay: "120ms" }}>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Recommended medicines
                </div>
                <ul className="mt-3 space-y-2">
                  {remedy.medicines.map((m) => (
                    <li key={m} className="flex items-center gap-3 text-sm">
                      <span className="h-2 w-2 rounded-full bg-primary" style={{ boxShadow: "var(--glow-primary)" }} />
                      {m}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Precautions
                </div>
                <ul className="mt-3 space-y-2">
                  {remedy.precautions.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm">
                  Consult a <strong className="text-primary">{remedy.specialist}</strong>
                </div>
              </div>
            )}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Educational project output — not a substitute for professional medical advice.
          </p>
        </section>
      )}

      {/* Pipeline */}
      <section className="scene-3d mt-24">
        <h2 className="text-2xl font-semibold">The ML pipeline behind it</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-4">
          {[
            { t: "Load & encode", d: "Symptom dataset read with pandas, 40 binary features." },
            { t: "Split", d: "Stratified 80/20 train-test split, fixed random state." },
            { t: "Train & compare", d: "Decision Tree, Random Forest and Gaussian Naive Bayes evaluated." },
            { t: "Deploy", d: `Best model (${MODEL_NAME}) exported and served for live inference.` },
          ].map((s, i) => (
            <div
              key={s.t}
              className="card-3d card-3d-hover animate-rise-in p-6"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl font-bold text-primary/40">0{i + 1}</div>
              <div className="mt-2 font-semibold">{s.t}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
