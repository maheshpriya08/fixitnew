"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";

const contacts = [
  { icon: Phone, label: "Phone", value: "+91 90000 12345", href: "tel:+919000012345" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 90000 12345", href: "https://wa.me/919000012345" },
  { icon: Mail, label: "Email", value: "hello@fixright.in", href: "mailto:hello@fixright.in" },
  { icon: MapPin, label: "Office Address", value: "12, Lake View Road, Adyar, Chennai – 600020", href: "#" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-emerald">
            Contact us
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            We&apos;re a call away.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {contacts.map((c) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  className="focus-ring flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {c.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-ink">{c.value}</span>
                  </span>
                </a>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm"
          >
            <iframe
              title="FixRight office location map"
              src="https://www.google.com/maps?q=Adyar,Chennai&output=embed"
              className="h-[320px] w-full lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
