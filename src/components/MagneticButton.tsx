import { motion } from "motion/react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  tone?: "primary" | "secondary";
};

type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>;
type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

function buttonClassName(tone: "primary" | "secondary") {
  return [
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-5 py-3 text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-0",
    tone === "primary"
      ? "border-transparent bg-text text-bg shadow-glow"
      : "border-border bg-white/2 text-text backdrop-blur-md",
  ].join(" ");
}

const spring = { type: "spring", stiffness: 360, damping: 22 };

export function MagneticButton({ children, tone = "primary", className = "", ...props }: AnchorProps) {
  return (
    <motion.a
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={spring}
      className={`${buttonClassName(tone)} ${className}`.trim()}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
    </motion.a>
  );
}

export function MagneticActionButton({ children, tone = "secondary", className = "", ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={spring}
      className={`${buttonClassName(tone)} ${className}`.trim()}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
    </motion.button>
  );
}
