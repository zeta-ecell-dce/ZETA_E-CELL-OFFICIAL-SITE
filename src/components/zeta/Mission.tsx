import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

const MISSION = [
  "Foster a genuine entrepreneurship culture on campus.",
  "Encourage innovation and original problem-solving.",
  "Support startup ideas from spark to MVP.",
  "Build future founders who create opportunity.",
  "Connect students with mentors, investors, and industry.",
];

const VALUES = [
  "Innovation",
  "Leadership",
  "Execution",
  "Growth",
  "Integrity",
  "Collaboration",
  "Impact",
  "Excellence",
  "Fearless Thinking",
  "Continuous Learning",
];

export function Mission() {
  return (
    <section id="mission" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Our Mission" title="Five commitments. One outcome." />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {MISSION.map((m, i) => (
            <motion.div
              key={m}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-panel flex gap-5 rounded-lg p-6 transition-all hover:border-zeta-blue/40 hover:shadow-[0_0_30px_rgba(32,98,255,0.2)]"
            >
              <div className="font-display shrink-0 text-2xl font-bold text-zeta-blue">
                {String(i + 1).padStart(2, "0")}
              </div>
              <p className="text-silver">{m}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <p className="eyebrow text-center">Core Values</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {VALUES.map((v) => (
              <span
                key={v}
                className="hairline rounded-md bg-black/40 px-3 py-1.5 font-grotesk text-xs text-silver"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
