import { motion } from "motion/react";
import zetaLockup from "@/assets/zeta-lockup.png";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center px-5 pt-24">
      <div className="mx-auto max-w-5xl text-center">
        <motion.img
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          src={zetaLockup}
          alt="ZETA — Zenith for Entrepreneurship, Technology & Advancement"
          className="mx-auto w-full max-w-[520px]"
          fetchPriority="high"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="font-display mt-6 text-xs tracking-[0.3em] text-silver sm:text-sm"
        >
          ZENITH FOR ENTREPRENEURSHIP, TECHNOLOGY &amp; ADVANCEMENT
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 text-sm text-smoke sm:text-base"
        >
          Entrepreneurship Cell &middot; Dhanalakshmi College of Engineering
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-1 text-xs text-smoke sm:text-sm"
        >
          National Entrepreneurship Challenge 2026 &middot; Powered by E-Cell, IIT Bombay
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="font-display mt-10 flex flex-wrap items-center justify-center gap-3 text-xs tracking-[0.3em] text-white sm:text-sm"
        >
          <span>INNOVATE</span>
          <span className="text-zeta-blue">•</span>
          <span>ELEVATE</span>
          <span className="text-zeta-blue">•</span>
          <span>DOMINATE</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#join"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-md bg-zeta-blue px-6 py-3 font-display text-xs tracking-[0.25em] text-white transition-all hover:shadow-[0_0_30px_rgba(32,98,255,0.6)]"
          >
            JOIN TEAM ZETA
          </a>
          <a
            href="#vision"
            className="hairline inline-flex items-center justify-center rounded-md bg-transparent px-6 py-3 font-display text-xs tracking-[0.25em] text-silver transition-all hover:border-zeta-blue hover:text-white hover:shadow-[0_0_20px_rgba(32,98,255,0.4)]"
          >
            OUR VISION
          </a>
        </motion.div>
      </div>
    </section>
  );
}
