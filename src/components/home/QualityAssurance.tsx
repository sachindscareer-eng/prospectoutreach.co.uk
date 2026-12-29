"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Copy,
  Crosshair,
  DatabaseZap,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/** Quality checkpoints every lead passes through, in the order they happen. */
const checks: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Crosshair, title: "ICP-based prospect identification", text: "Every prospect is matched to your ideal customer profile before outreach begins." },
  { icon: DatabaseZap, title: "Contact & company data validation", text: "Names, job titles, emails and company details are checked for accuracy." },
  { icon: Copy, title: "Duplicate & exclusion checks", text: "Duplicates, existing customers and suppression lists are removed." },
  { icon: ClipboardCheck, title: "BANT qualification", text: "Leads are qualified against the agreed campaign criteria: budget, authority, need and timeline." },
  { icon: PhoneCall, title: "Human-led tele-verification", text: "Where applicable, our team confirms details and interest on a call." },
  { icon: PackageCheck, title: "Quality-controlled lead delivery", text: "Only leads that pass every check are delivered to your team." },
];

export function QualityAssurance() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const inView = useInView(listRef, { once: true, margin: "-120px" });
  // checkpoints tick on one by one when the list scrolls into view
  const [passed, setPassed] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setPassed(checks.length);
      return;
    }
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setPassed(n);
      if (n >= checks.length) clearInterval(id);
    }, 420);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const pct = Math.round((passed / checks.length) * 100);

  return (
    <section id="quality" aria-labelledby="quality-heading" className="relative overflow-hidden bg-background py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#4f7bff]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#e552ff]/10 blur-[110px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "120px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
              <ShieldCheck className="h-4 w-4" />
              Quality assurance
            </span>
            <h2 id="quality-heading" className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Quality is built into{" "}
              <span className="bg-gradient-to-r from-[#8b6fff] to-[#c084fc] bg-clip-text text-transparent">every campaign</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              Every lead passes a series of quality checkpoints before it reaches your sales team, so you get accurate,
              relevant and qualified prospects, not just names on a list.
            </p>

            {/* live score card */}
            <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-white/[0.08] bg-[#0e0d14] p-5 text-left lg:mx-0">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-white/70">Lead quality checks passed</span>
                <span className="font-syne text-lg font-bold text-white">
                  {passed}/{checks.length}
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#4f7bff] via-[#a855f7] to-[#e552ff]"
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </div>
              <p className="mt-3 flex items-center gap-2 text-[12.5px] text-white/55">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors ${
                    passed === checks.length ? "bg-emerald-400 text-[#06140d]" : "bg-white/10 text-transparent"
                  }`}
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                </span>
                {passed === checks.length ? "Ready for delivery" : "Running quality checks…"}
              </p>
            </div>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c084fc] transition-colors hover:text-white"
            >
              Ask about our quality process
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* checkpoint list */}
          <ol ref={listRef} className="relative space-y-3">
            <span aria-hidden className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-white/[0.08]" />
            <motion.span
              aria-hidden
              className="absolute left-[1.6rem] top-6 w-px origin-top bg-gradient-to-b from-[#4f7bff] via-[#a855f7] to-[#e552ff]"
              style={{ height: "calc(100% - 3rem)" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: passed / checks.length }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
            {checks.map((c, i) => {
              const done = i < passed;
              return (
                <li
                  key={c.title}
                  data-spotlight
                  className={`group relative flex gap-4 rounded-2xl border p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-[#7c5cff]/45 sm:p-5 ${
                    done ? "border-white/[0.1] bg-[#100e1a]" : "border-white/[0.06] bg-[#0b0a10]"
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-[2.4rem] w-[2.4rem] shrink-0 items-center justify-center rounded-xl transition-all duration-500 ${
                      done
                        ? "bg-gradient-to-br from-[#7c5cff] to-[#e552ff] text-white shadow-[0_8px_24px_-8px_rgba(168,85,247,0.8)]"
                        : "border border-white/10 bg-[#0e0d14] text-white/40"
                    }`}
                  >
                    <c.icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className={`text-[15px] font-semibold transition-colors ${done ? "text-white" : "text-white/60"}`}>{c.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">{c.text}</p>
                  </div>
                  <span
                    aria-hidden
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                      done ? "scale-100 bg-emerald-400/15 text-emerald-400" : "scale-75 bg-white/[0.04] text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
