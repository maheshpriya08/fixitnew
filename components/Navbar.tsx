"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-glass transition-all duration-300",
            scrolled ? "shadow-glow" : ""
          )}
        >
          <a href="#home" className="flex items-center gap-2 focus-ring rounded-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
              <Wrench className="h-4.5 w-4.5" size={18} strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-ink">
              Fix<span className="text-gradient">Right</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-white/70 hover:text-brand-blue"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="focus-ring hidden rounded-xl bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] sm:inline-block"
            >
              Book Now
            </a>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="focus-ring rounded-xl p-2 text-ink md:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="glass mt-2 overflow-hidden rounded-2xl shadow-glass md:hidden"
            >
              <div className="flex flex-col p-2">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-white/70"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href="#book"
                  onClick={() => setOpen(false)}
                  className="focus-ring mt-1 rounded-lg bg-brand-gradient px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Book Now
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
