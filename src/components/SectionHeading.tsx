import { motion, type Variants } from "motion/react";

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

interface SectionHeadingProps {
  number: string;
  title: string;
  description: string;
}

export function SectionHeading({ number, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      variants={headingVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className="max-w-3xl"
    >
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.42em] text-accent/90">{number}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">{description}</p>
    </motion.div>
  );
}