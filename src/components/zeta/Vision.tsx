import { motion } from "motion/react";

export function Vision() {
  return (
    <section id="vision" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-lg p-8 sm:p-14"
          style={{
            background:
              "linear-gradient(120deg, rgba(32,98,255,0.15) 0%, rgba(32,98,255,0.02) 60%, transparent 100%)",
            borderLeft: "3px solid var(--zeta-blue)",
            border: "1px solid var(--zeta-hairline)",
            borderLeftWidth: "3px",
            borderLeftColor: "var(--zeta-blue)",
          }}
        >
          <p className="eyebrow">Our Vision</p>
          <p className="font-display mt-6 text-2xl leading-relaxed text-white sm:text-3xl md:text-4xl md:leading-[1.3]">
            To build India's most impactful{" "}
            <span className="text-zeta-blue">student innovation ecosystem</span> — where every
            ambitious student has the opportunity to innovate, build, and lead.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
