import zetaMark from "@/assets/zeta-mark.png";

const LINKS = [
  { href: "#vision", label: "Vision" },
  { href: "#mission", label: "Mission" },
  { href: "#team", label: "Team" },
  { href: "#join", label: "Join" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-hairline px-5 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <img src={zetaMark} alt="ZETA" className="h-12 w-12" />
            <div>
              <p className="font-display text-lg font-bold tracking-[0.25em] text-white">
                ZETA
              </p>
              <p className="mt-1 text-xs text-smoke">
                Zenith for Entrepreneurship, Technology &amp; Advancement
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-grotesk text-sm text-smoke transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start gap-4 border-t border-hairline pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-smoke">
            Team Zeta &middot; E-Cell, Dhanalakshmi College of Engineering &middot; NEC{" "}
            {new Date().getFullYear()} &middot; Powered by E-Cell, IIT Bombay
          </p>
          <p className="font-display text-[10px] tracking-[0.3em] text-silver">
            INNOVATE <span className="text-zeta-blue">•</span> ELEVATE{" "}
            <span className="text-zeta-blue">•</span> DOMINATE
          </p>
        </div>
      </div>
    </footer>
  );
}
