import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";
import { navLinks } from "../data/portfolio";
import { MagneticButton } from "./MagneticButton";

interface SiteNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function SiteNav({ activeSection, onNavigate }: SiteNavProps) {
  const [isCompact, setIsCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsCompact(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const sectionId = href.replace("#", "");
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-bg/70 backdrop-blur-xl transition-all duration-300 ${
          isCompact ? "px-4 py-3 shadow-glow" : "px-5 py-4"
        }`}
      >
        <a
          href="#home"
          onClick={(event) => handleNavigate(event, "#home")}
          className="group inline-flex items-center gap-3"
          aria-label="Sai Sreeharsha home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 font-display text-sm font-semibold tracking-[0.26em] text-text">
            S/
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-[0.24em] text-text">SAI / SREEHARSHA</span>
            <span className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.34em] text-muted">
              <span className="mr-2 inline-flex h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_0_4px_rgba(99,213,255,0.16)]" />
              active
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavigate(event, link.href)}
                className={`rounded-full px-4 py-2 text-sm transition duration-300 ${
                  isActive ? "bg-white/10 text-text" : "text-muted hover:bg-white/5 hover:text-text"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden xl:block">
          <MagneticButton tone="secondary" href="#contact" onClick={(event) => handleNavigate(event, "#contact")}>
            Let&apos;s talk
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-text transition hover:border-accent/30 hover:bg-white/[0.07] xl:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          <span className="relative h-4 w-4">
            <span className={`absolute left-0 top-0 h-0.5 w-4 rounded-full bg-current transition duration-300 ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-4 rounded-full bg-current transition duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-4 rounded-full bg-current transition duration-300 ${mobileOpen ? "translate-y-[-7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-7xl px-4 sm:px-6 xl:hidden"
          >
            <div className="rounded-[1.75rem] border border-white/10 bg-bg/92 p-4 shadow-glow backdrop-blur-xl">
              <nav className="grid gap-2" aria-label="Mobile navigation">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(event) => handleNavigate(event, link.href)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition duration-300 ${
                        isActive ? "border-accent/30 bg-accent/10 text-text" : "border-white/10 bg-white/[0.03] text-muted hover:bg-white/[0.05] hover:text-text"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-muted">{link.href.slice(1)}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-wrap gap-3">
                <MagneticButton tone="secondary" href="#contact" onClick={(event) => handleNavigate(event, "#contact")}>
                  Let&apos;s talk
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
