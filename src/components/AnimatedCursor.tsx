import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface PointerState {
  x: number;
  y: number;
  hovering: boolean;
  enabled: boolean;
}

export function AnimatedCursor() {
  const [state, setState] = useState<PointerState>({ x: 0, y: 0, hovering: false, enabled: false });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    const updateEnabled = () => setState((current) => ({ ...current, enabled: mediaQuery.matches }));
    updateEnabled();
    mediaQuery.addEventListener("change", updateEnabled);

    const handleMove = (event: PointerEvent) => {
      if (!mediaQuery.matches) {
        return;
      }

      setState((current) => ({ ...current, x: event.clientX, y: event.clientY }));
    };

    const handleOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-cursor='hover']");
      setState((current) => ({ ...current, hovering: Boolean(interactive) }));
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, true);
    window.addEventListener("pointerout", handleOver, true);

    return () => {
      mediaQuery.removeEventListener("change", updateEnabled);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver, true);
      window.removeEventListener("pointerout", handleOver, true);
    };
  }, []);

  if (!state.enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[70] hidden h-3 w-3 rounded-full bg-accent shadow-[0_0_25px_rgba(99,213,255,0.55)] md:block"
        animate={{ x: state.x - 6, y: state.y - 6, opacity: 1 }}
        transition={{ type: "spring", stiffness: 900, damping: 40, mass: 0.15 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[69] hidden rounded-full border border-accent/40 bg-accent/8 backdrop-blur-sm md:block"
        animate={{
          x: state.x - (state.hovering ? 20 : 14),
          y: state.y - (state.hovering ? 20 : 14),
          width: state.hovering ? 40 : 28,
          height: state.hovering ? 40 : 28,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 26, mass: 0.3 }}
      />
    </>
  );
}
