import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

const ACRONYM = [
  { letter: "Z", label: "Zenith", tag: "The peak of ambition & performance." },
  { letter: "E", label: "Entrepreneurship", tag: "Building ventures, not just résumés." },
  { letter: "T", label: "Technology", tag: "An engineering-first mindset." },
  { letter: "A", label: "Advancement", tag: "Relentless growth & impact." },
];

const AUDIENCE = [
  "Student Entrepreneurs",
  "Innovators",
  "Startup Founders",
  "Developers",
  "Designers",
  "Investors",
  "Campus Leaders",
];

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="The Brand" title="Turning Ambition Into Enterprise.">
          <p className="mx-auto max-w-2xl">
            ZETA is the entrepreneurship identity of Dhanalakshmi College of Engineering — a
            student-led innovation cell built under the National Entrepreneurship Challenge
            2026, powered by E-Cell, IIT Bombay. We exist to help students think like
            founders, build like engineers, and lead like the innovators this decade demands.
          </p>
        </SectionHeading>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACRONYM.map((a, i) => (
            <motion.div
              key={a.letter}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-panel rounded-lg p-6 transition-all hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(32,98,255,0.25)]"
            >
              <div className="font-display text-6xl font-bold text-zeta-blue">
                {a.letter}
              </div>
              <div className="font-display mt-3 text-sm tracking-[0.2em] text-white">
                {a.label.toUpperCase()}
              </div>
              <p className="mt-2 text-sm text-smoke">{a.tag}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="glass-panel rounded-lg p-6">
            <p className="eyebrow">Category</p>
            <p className="mt-2 font-display text-lg text-white">
              Student Entrepreneurship Organization
            </p>
          </div>
          <div className="glass-panel rounded-lg p-6">
            <p className="eyebrow">Industry</p>
            <p className="mt-2 font-display text-lg text-white">
              Innovation &middot; Entrepreneurship &middot; Technology &middot; Leadership
            </p>
          </div>
        </div>

        <div className="mt-12">
          <p className="eyebrow text-center">Who We Build For</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {AUDIENCE.map((a) => (
              <span
                key={a}
                className="hairline rounded-full bg-zeta-navy/30 px-4 py-2 font-grotesk text-xs text-silver"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
