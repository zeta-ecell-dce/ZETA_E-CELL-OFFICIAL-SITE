import { motion } from "motion/react";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {children && <div className="mt-5 text-smoke">{children}</div>}
    </motion.div>
  );
}
