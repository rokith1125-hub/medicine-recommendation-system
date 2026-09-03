import { labelOf } from "@/lib/predict";

export function SymptomChip({
  feature,
  active,
  onToggle,
}: {
  feature: string;
  active: boolean;
  onToggle: (f: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onToggle(feature)}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-secondary/40 text-muted-foreground hover:border-primary/60 hover:text-foreground"
      }`}
      style={active ? { boxShadow: "var(--glow-primary)", transform: "translateZ(20px)" } : undefined}
    >
      {labelOf(feature)}
    </button>
  );
}
