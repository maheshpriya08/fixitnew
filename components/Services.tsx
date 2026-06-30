"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-emerald">
            What we fix
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Five trades. One trusted team.
          </h2>
          <p className="mt-4 text-slate-600">
            Every job is handled by a company-assigned professional matched to your exact problem.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col overflow-hidden rounded-xl3 border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} text-white shadow-glow`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-ink">{s.name}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{s.tagline}</p>

                <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-slate-600 xs:grid-cols-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check size={14} className="shrink-0 text-brand-emerald" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#book"
                  className="focus-ring mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-blueDeep"
                >
                  Book Now
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
