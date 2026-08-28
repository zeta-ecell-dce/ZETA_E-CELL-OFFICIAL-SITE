import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import zetaMark from "@/assets/zeta-mark.png";

const LINKS = [
  { href: "#vision", label: "Vision" },
  { href: "#mission", label: "Mission" },
  { href: "#team", label: "Team" },
  { href: "#join", label: "Join" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-xl" : ""
      }`}
      style={{
        backgroundColor: scrolled ? "rgba(0,0,0,0.65)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--zeta-hairline)" : "1px solid transparent",
      }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img src={zetaMark} alt="ZETA" className="h-9 w-9" />
          <span className="font-display text-lg font-bold tracking-[0.25em] text-white">
            ZETA
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-grotesk text-sm text-smoke transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <span className="hairline rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] text-zeta-blue">
            NEC 2026
          </span>
        </div>

        <button
          type="button"
          className="md:hidden text-silver"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-black/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 font-grotesk text-sm text-silver hover:bg-zeta-navy"
              >
                {l.label}
              </a>
            ))}
            <span className="hairline mt-2 self-start rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] text-zeta-blue">
              NEC 2026
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
