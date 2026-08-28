import { motion } from "motion/react";
import { Linkedin } from "lucide-react";
import { type Member } from "@/lib/members";
import zetaMark from "@/assets/zeta-mark.png";

export function MemberCard({ member, index }: { member: Member; index: number }) {
  return (
    <motion.div
      id={`member-${member.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.4) }}
      className="glass-panel group rounded-lg p-5 transition-all hover:-translate-y-1 hover:border-zeta-blue/40 hover:shadow-[0_0_35px_rgba(32,98,255,0.28)]"
    >
      <div className="flex items-center gap-4">
        <div className="hairline relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-zeta-navy/60">
          {member.photo_url ? (
            <img
              src={member.photo_url}
              alt={member.full_name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={zetaMark}
              alt=""
              className="h-full w-full object-contain p-3 opacity-70"
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display truncate text-base font-semibold text-white">
            {member.full_name}
          </h3>
          <p className="font-display mt-1 truncate text-[10px] uppercase tracking-[0.2em] text-zeta-blue">
            {member.role}
          </p>
        </div>
      </div>

      <p className="mt-4 line-clamp-3 italic text-sm text-smoke">
        &ldquo;{member.vision}&rdquo;
      </p>

      {member.linkedin && (
        <div className="mt-4 flex items-center gap-3 border-t border-hairline pt-3">
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.full_name} on LinkedIn`}
            className="text-smoke transition-colors hover:text-zeta-blue"
          >
            <Linkedin size={16} />
          </a>
        </div>
      )}
    </motion.div>
  );
}
