import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Calendar, Trash2, Stethoscope } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/history")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) throw redirect({ to: "/auth", search: { next: "/history" } });
  },
  head: () => ({
    meta: [
      { title: "Prediction History — MediSense AI" },
      { name: "description", content: "View and manage your saved disease predictions and medicine recommendations." },
      { property: "og:title", content: "Prediction History — MediSense AI" },
      { property: "og:description", content: "View and manage your saved disease predictions and medicine recommendations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/history" }],
  }),
  component: HistoryPage,
});

const historyQuery = {
  queryKey: ["prediction-history"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("predictions")
      .select("id, disease, confidence, symptoms, medicines, precautions, specialist, created_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },
};

function HistoryPage() {
  const { data: rows, refetch } = useSuspenseQuery(historyQuery);

  const deleteItem = async (id: string) => {
    const { error } = await supabase.from("predictions").delete().eq("id", id);
    if (error) return;
    await refetch();
  };

  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-12">
      <section className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-block rounded-full border border-border bg-secondary/40 px-4 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Saved results
          </span>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Prediction history</h1>
        </div>
        <Link to="/checker">
          <Button className="rounded-full px-6">Run new check</Button>
        </Link>
      </section>

      {rows.length === 0 ? (
        <div className="mt-14 card-3d p-10 text-center">
          <Stethoscope className="mx-auto h-10 w-10 text-muted-foreground" />
          <h2 className="mt-4 text-xl font-semibold">No predictions yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Run a symptom check and save your result to see it here.</p>
          <Link to="/checker" className="mt-5 inline-block rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">
            Go to checker
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-5">
          {rows.map((row) => (
            <div key={row.id} className="card-3d p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(row.created_at).toLocaleString()}
                  </div>
                  <h3 className="mt-1 text-2xl font-semibold text-gradient">{row.disease}</h3>
                  <p className="text-sm text-muted-foreground">Confidence {(row.confidence * 100).toFixed(1)}%</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => deleteItem(row.id)} aria-label="Delete prediction">
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
              <div className="mt-5 grid gap-4 border-t border-border/40 pt-5 md:grid-cols-3">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Symptoms</div>
                  <p className="mt-1 text-sm">{Array.isArray(row.symptoms) ? row.symptoms.join(", ") : row.symptoms}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Medicines</div>
                  <p className="mt-1 text-sm">{Array.isArray(row.medicines) ? row.medicines.join(", ") : row.medicines}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Specialist</div>
                  <p className="mt-1 text-sm font-medium text-primary">{row.specialist}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
