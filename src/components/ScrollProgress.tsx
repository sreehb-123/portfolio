import { motion, useScroll, useTransform } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="fixed left-0 top-0 z-[60] h-0.5 w-full bg-white/5">
      <motion.div className="h-full origin-left bg-gradient-to-r from-accent via-white to-accent" style={{ scaleX }} />
    </div>
  );
}