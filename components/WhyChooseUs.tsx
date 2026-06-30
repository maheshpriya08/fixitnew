"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  ShieldCheck,
  BadgeCheck,
  Wallet,
  Timer,
  Sparkles,
  Headset,
  FileCheck2,
  Hammer,
} from "lucide-react";

const points = [
  { icon: ShieldCheck, title: "Company Assigned", desc: "Every professional is hired, vetted and managed directly by FixRight." },
  { icon: BadgeCheck, title: "Verified Workers", desc: "ID checks, background screening and skills tests before they ever visit you." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Transparent, upfront rates with no hidden call-out charges." },
  { icon: Timer, title: "Fast Response", desc: "Most requests are matched with a professional in under an hour." },
  { icon: Sparkles, title: "Quality Work", desc: "Every job is checked against our internal quality checklist." },
  { icon: Headset, title: "Customer Support", desc: "A real team you can reach by phone or WhatsApp, every day." },
  { icon: FileCheck2, title: "Service Warranty", desc: "Workmanship is covered, so issues after the visit are fixed free." },
  { icon: Hammer, title: "Professional Equipment", desc: "Pros arrive with the right tools, not the bare minimum." },
];

const stats = [
  { value: 12500, suffix: "+", label: "Jobs completed" },
  { value: 98, suffix: "%", label: "Customer satisfaction" },
  { value: 45, suffix: "min", label: "Avg. response time" },
  { value: 2, suffix: " cities", label: "Chennai & Kumbakonam" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.floor(v).toLocaleString("en-IN"));

  useEffect(() => {
    if (inView) {
      const controls = animate(motionVal, value, { duration: 1.6, ease: "easeOut" });
      return () => controls.stop();
    }
  }, [inView, value, motionVal]);

  return (
    <span ref={ref} className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="about" className="relative bg-slate-50/70 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
            Why FixRight
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Built for homes, apartments and hotels that can&apos;t afford guesswork.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 rounded-xl3 bg-white p-6 shadow-sm sm:grid-cols-4 sm:p-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <Counter value={s.value} suffix={s.suffix} />
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <Icon size={18} />
                </div>
                <h3 className="font-display text-base font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{p.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
