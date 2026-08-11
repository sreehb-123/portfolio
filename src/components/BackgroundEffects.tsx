interface BackgroundEffectsProps {
  pointerX: number;
  pointerY: number;
  enabled: boolean;
}

export function BackgroundEffects({ pointerX, pointerY, enabled }: BackgroundEffectsProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,213,255,0.10),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(138,107,255,0.12),transparent_26%)]" />
      <div className="absolute inset-0 bg-grid-fine bg-[size:56px_56px] opacity-[0.22] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: enabled ? 1 : 0.4,
          background: enabled
            ? `radial-gradient(circle at ${pointerX}% ${pointerY}%, rgba(99,213,255,0.18), transparent 18%), radial-gradient(circle at ${Math.min(pointerX + 20, 100)}% ${Math.max(pointerY - 10, 0)}%, rgba(162,89,255,0.09), transparent 18%)`
            : "radial-gradient(circle at 50% 16%, rgba(99,213,255,0.08), transparent 24%)",
        }}
      />
      <div className="noise-layer absolute inset-0 opacity-25 mix-blend-soft-light" />
    </div>
  );
}