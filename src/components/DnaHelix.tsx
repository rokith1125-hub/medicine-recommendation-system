const RUNGS = 22;

export function DnaHelix() {
  return (
    <div className="scene-3d pointer-events-none flex h-[420px] w-full items-center justify-center">
      <div className="helix relative h-[360px] w-[160px]">
        {Array.from({ length: RUNGS }).map((_, i) => {
          const angle = (i / RUNGS) * 720;
          const y = (i / (RUNGS - 1)) * 340 - 170;
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `translate(-50%, -50%) translateY(${y}px) rotateY(${angle}deg)` }}
            >
              <div className="flex items-center gap-1" style={{ transformStyle: "preserve-3d" }}>
                <span
                  className="block h-3 w-3 rounded-full bg-primary"
                  style={{ transform: "translateX(-52px)", boxShadow: "var(--glow-primary)" }}
                />
                <span className="block h-[2px] w-[104px] bg-border" />
                <span
                  className="block h-3 w-3 rounded-full bg-accent"
                  style={{ transform: "translateX(52px)", boxShadow: "var(--glow-accent)" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
