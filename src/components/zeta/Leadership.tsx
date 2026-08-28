import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import zetaMark from "@/assets/zeta-mark.png";

export function Leadership() {
  return (
    <section id="leadership" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel relative overflow-hidden rounded-lg p-8 sm:p-12"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(32,98,255,0.7) 0%, rgba(32,98,255,0) 70%)",
            }}
          />

          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
            <div className="relative mx-auto md:mx-0">
              <div className="hairline flex h-32 w-32 items-center justify-center rounded-full bg-black/60">
                <img src={zetaMark} alt="" className="h-16 w-16 opacity-80" />
              </div>
              <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-zeta-blue">
                <ShieldCheck size={16} className="text-white" />
              </div>
            </div>

            <div>
              <p className="eyebrow">Leadership</p>
              <h3 className="font-display mt-3 text-3xl font-bold tracking-wide text-white sm:text-4xl">
                BALAVIGNESHWAR
              </h3>
              <p className="mt-2 font-grotesk text-sm text-zeta-blue">
                Team Lead &amp; Campus Ambassador &middot; Team Zeta
              </p>
              <div className="hairline mt-4 inline-flex items-center gap-2 rounded-full bg-zeta-blue/10 px-3 py-1.5 text-xs text-silver">
                <span className="h-1.5 w-1.5 rounded-full bg-zeta-blue" />
                Campus Ambassador — E-Cell, IIT Bombay (2026)
              </div>
              <p className="mt-5 text-silver">
                Leads TEAM ZETA's mission on campus — to leave Dhanalakshmi College of
                Engineering more entrepreneurial than we found it. Every initiative, from
                workshops to demo days, is built to turn ambitious students into people who
                can build, ship, and lead.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
