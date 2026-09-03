export function PillSpinner() {
  return (
    <div className="scene-3d flex items-center justify-center py-4">
      <div className="pill-3d relative h-16 w-32">
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: "var(--grad-hero)", boxShadow: "var(--glow-primary)" }}
        />
        <div
          className="absolute inset-y-0 left-0 w-1/2 rounded-l-full bg-secondary/80"
          style={{ transform: "translateZ(1px)" }}
        />
      </div>
    </div>
  );
}
