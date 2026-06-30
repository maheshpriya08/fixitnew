"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/lib/data";

export default function BookingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [fileName, setFileName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1200);
  };

  return (
    <section id="book" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
            Book a service
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Tell us what&apos;s wrong. We&apos;ll send the right person.
          </h2>
          <p className="mt-4 text-slate-600">
            Fill in the details below and our team will confirm your booking within minutes.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="glass mt-12 rounded-xl3 p-6 shadow-glass sm:p-10"
        >
          {status === "done" ? (
            <div className="flex flex-col items-center py-10 text-center">
              <CheckCircle2 className="text-brand-emerald" size={48} />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                Booking request received
              </h3>
              <p className="mt-2 max-w-sm text-sm text-slate-600">
                A FixRight coordinator will call you shortly to confirm your professional and
                arrival time.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="focus-ring mt-6 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white"
              >
                Book another service
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Name" htmlFor="name">
                <input
                  id="name"
                  required
                  placeholder="Your full name"
                  className="form-input"
                />
              </Field>
              <Field label="Phone Number" htmlFor="phone">
                <input
                  id="phone"
                  required
                  type="tel"
                  placeholder="98765 43210"
                  className="form-input"
                />
              </Field>
              <Field label="Location" htmlFor="location">
                <input
                  id="location"
                  required
                  placeholder="Area, city — e.g. Adyar, Chennai"
                  className="form-input"
                />
              </Field>
              <Field label="Select Service" htmlFor="service">
                <select id="service" required defaultValue="" className="form-input">
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred Date" htmlFor="date">
                <input id="date" required type="date" className="form-input" />
              </Field>
              <Field label="Preferred Time" htmlFor="time">
                <input id="time" required type="time" className="form-input" />
              </Field>
              <Field label="Problem Description" htmlFor="desc" full>
                <textarea
                  id="desc"
                  required
                  rows={4}
                  placeholder="e.g. Kitchen tap has been leaking since yesterday morning."
                  className="form-input resize-none"
                />
              </Field>
              <Field label="Upload Image (optional)" htmlFor="image" full>
                <label
                  htmlFor="image"
                  className="focus-ring flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/70 px-4 py-5 text-sm text-slate-500 transition-colors hover:border-brand-blue hover:text-brand-blue"
                >
                  <Upload size={16} />
                  {fileName ?? "Click to upload a photo of the issue"}
                  <input
                    id="image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                  />
                </label>
              </Field>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={17} className="animate-spin" /> Submitting…
                    </>
                  ) : (
                    "Submit Booking Request"
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      <style jsx global>{`
        .form-input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgb(226 232 240);
          background: rgba(255, 255, 255, 0.8);
          padding: 0.8rem 1rem;
          font-size: 0.875rem;
          color: #0b1220;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .form-input:focus {
          border-color: #1450c4;
          box-shadow: 0 0 0 3px rgba(20, 80, 196, 0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
  full,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}
