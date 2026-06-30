import { Wrench, Instagram, Facebook, Linkedin, Twitter } from "lucide-react";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#" },
      { label: "Support", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Electrical", href: "#services" },
      { label: "Plumbing", href: "#services" },
      { label: "PVC Work", href: "#services" },
      { label: "Welding & Fabrication", href: "#services" },
      { label: "Photography", href: "#services" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white">
                <Wrench size={18} strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-ink">
                Fix<span className="text-gradient">Right</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-slate-500">
              Tell us the problem. We&apos;ll handle the rest. Verified, company-assigned
              professionals for homes, apartments and hotels in Chennai &amp; Kumbakonam.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-brand-blue hover:text-white"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold text-ink">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="focus-ring text-sm text-slate-500 transition-colors hover:text-brand-blue"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} FixRight Home Services Pvt. Ltd. All rights reserved.</p>
          <p>Chennai · Kumbakonam</p>
        </div>
      </div>
    </footer>
  );
}
