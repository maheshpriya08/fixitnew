"use client";

import { motion } from "framer-motion";
import { MessageSquareText, BrainCircuit, UserCheck, Hammer, Star } from "lucide-react";

const steps = [
  { icon: MessageSquareText, title: "Describe your problem", desc: "Type or speak it in plain words — no technical terms needed." },
  { icon: BrainCircuit, title: "We understand your request", desc: "Our system reads your description and identifies the right trade." },
  { icon: UserCheck, title: "A verified professional is assigned", desc: "FixRight directly assigns a vetted pro near you — not a random bid." },
  { icon: Hammer, title: "The professional completes the work", desc: "Arrives on time, equipped, and finishes the job to our checklist." },
  { icon: Star, title: "You give feedback", desc: "Rate the visit so we keep every professional accountable." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-emerald">
            The process
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            From problem to fixed, in five steps.
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-brand-blue via-brand-emerald to-brand-blue sm:block" />
          <ol className="space-y-8">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative flex items-start gap-5 sm:gap-6"
                >
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon size={22} />
                  </span>
                  <div className="glass flex-1 rounded-2xl p-5 shadow-sm sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
