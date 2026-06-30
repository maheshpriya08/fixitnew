"use client";

import { motion } from "framer-motion";
import { Briefcase, ListChecks } from "lucide-react";
import { professionals } from "@/lib/data";

export default function Professionals() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-emerald">
            Our professionals
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            The people behind every visit.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {professionals.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white ${p.color}`}>
                {p.initials}
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-ink">{p.name}</h3>
                <p className="text-xs font-medium text-brand-blue">{p.role}</p>
                <div className="mt-2 flex flex-col gap-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Briefcase size={12} /> {p.experience}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ListChecks size={12} /> {p.jobs}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
