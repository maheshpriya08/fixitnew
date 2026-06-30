"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mic, Search, Zap, Droplets, DoorOpen, Flame, Camera } from "lucide-react";
import { examplePrompts } from "@/lib/data";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % examplePrompts.length), 3200);
    return () => clearInterval(id);
  }, []);

  const handleListen = () => {
    setListening(true);
    setTimeout(() => setListening(false), 1800);
  };

  const floatIcons = [
    { Icon: Zap, top: "8%", left: "4%", delay: 0 },
    { Icon: Droplets, top: "68%", left: "2%", delay: 0.6 },
    { Icon: DoorOpen, top: "14%", left: "92%", delay: 1.1 },
    { Icon: Flame, top: "76%", left: "90%", delay: 1.6 },
    { Icon: Camera, top: "44%", left: "96%", delay: 0.3 },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-brand-radial pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-3xl" />
        <div className="absolute right-[-10%] bottom-[-10%] h-[400px] w-[500px] rounded-full bg-brand-emerald/10 blur-3xl" />
      </div>

      {floatIcons.map(({ Icon, top, left, delay }, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute hidden h-12 w-12 items-center justify-center rounded-2xl glass shadow-glass lg:flex"
          style={{ top, left }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay }}
        >
          <Icon className="text-brand-blue" size={20} />
        </motion.div>
      ))}

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-brand-blueDeep shadow-glass"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald" />
          Serving Chennai &amp; Kumbakonam, 7 days a week
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          Professional Home Services
          <br />
          You Can <span className="text-gradient">Trust</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg"
        >
          Need an electrician, plumber, PVC installer, welder, or photographer?
          Simply describe your problem and we&apos;ll assign the right professional.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass shadow-glow mx-auto mt-10 max-w-2xl rounded-2xl p-2 sm:p-2.5"
        >
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="relative flex flex-1 items-center">
              <Search className="absolute left-4 text-slate-400" size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder=""
                aria-label="Describe what you need"
                className="focus-ring w-full rounded-xl bg-white/70 py-3.5 pl-11 pr-3 text-sm text-ink placeholder:text-slate-400 sm:text-base"
              />
              {query.length === 0 && (
                <div className="pointer-events-none absolute left-11 right-3 overflow-hidden">
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="block truncate text-sm text-slate-400 sm:text-base"
                  >
                    {examplePrompts[index]}
                  </motion.span>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleListen}
                aria-label="Speak your request"
                className={`focus-ring flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors sm:px-4 ${
                  listening
                    ? "bg-brand-emerald text-white"
                    : "bg-white/80 text-brand-blueDeep hover:bg-white"
                }`}
              >
                <Mic size={17} className={listening ? "animate-pulse" : ""} />
                <span className="hidden sm:inline">{listening ? "Listening…" : "Speak"}</span>
              </button>
              <button className="focus-ring flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]">
                <Search size={17} />
                <span>Find Professional</span>
              </button>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-5 text-xs font-medium text-slate-400"
        >
          Tell us the problem. We&apos;ll handle the rest.
        </motion.p>
      </div>
    </section>
  );
}
