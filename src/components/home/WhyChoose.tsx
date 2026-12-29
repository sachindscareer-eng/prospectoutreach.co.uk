"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Target, ShieldCheck, Workflow, TrendingUp, Phone, Check, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Phone with a verification tick — lucide has no single icon for this. */
function PhoneVerified({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return (
    <span className="relative inline-flex">
      <Phone className={className} strokeWidth={strokeWidth} />
      <span className="absolute -bottom-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow ring-2 ring-[#8b5cf6]">
        <Check className="h-2.5 w-2.5 text-[#7c5cff]" strokeWidth={3.5} />
      </span>
    </span>
  );
}

const benefits = [
  {
    icon: Target,
    title: "ICP-matched targeting",
    typical: "Bought lists blasted to anyone with the right-sounding job title.",
    ours: "Prospects matched to your ICP by industry, size, role and buying signals.",
    description:
      "Forget spray-and-pray. Every prospect we surface matches your ideal customer profile — by industry, size, role and buying signals.",
    tags: ["Industry", "Role", "Signals"],
    gradient: "from-[#4f7bff] to-[#7c5cff]",
    glow: "bg-[#4f7bff]",
  },
  {
    icon: ShieldCheck,
    title: "Verified, compliant data",
    typical: "Stale contacts, high bounce rates and unclear compliance.",
    ours: "Verified, enriched B2B data handled in line with GDPR and CCPA.",
    description:
      "Bounced emails and wrong contacts kill momentum. Our B2B data is verified and enriched, and handled in line with GDPR and CCPA.",
    tags: ["GDPR", "CCPA", "Enriched"],
    gradient: "from-[#7c5cff] to-[#a855f7]",
    glow: "bg-[#7c5cff]",
  },
  {
    icon: PhoneVerified,
    title: "Human-Verified Lead Quality",
    typical: "Leads passed straight from a form or a list, unchecked.",
    ours: "Every lead tele-verified by our team for accuracy, relevance and fit.",
    description:
      "Every lead is tele-verified by our team to ensure accurate prospect information, business relevance, and qualification alignment before delivery.",
    tags: ["Tele-verified", "Qualified"],
    gradient: "from-[#8b5cf6] to-[#c084fc]",
    glow: "bg-[#8b5cf6]",
    featured: true,
  },
  {
    icon: Workflow,
    title: "Multi-channel outreach",
    typical: "One channel and one generic sequence for everyone.",
    ours: "Email, ABM, content syndication, LinkedIn and calling working in sync.",
    description:
      "Email marketing, ABM campaigns, content syndication, LinkedIn and calling run in sync, with every follow-up handled — so your team wakes up to replies.",
    tags: ["Email", "LinkedIn", "Follow-ups"],
    gradient: "from-[#a855f7] to-[#e552ff]",
    glow: "bg-[#a855f7]",
  },
  {
    icon: TrendingUp,
    title: "Meetings that convert",
    typical: "Calendar fillers that never show up or never buy.",
    ours: "Qualified meetings with a confirmed need and a real reason to move forward.",
    description:
      "We don’t just book calls. We qualify intent, confirm fit and pass through conversations with a real reason to move forward.",
    tags: ["Intent", "Fit", "Pipeline"],
    gradient: "from-[#e552ff] to-[#ff7ab8]",
    glow: "bg-[#e552ff]",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const CYCLE_MS = 4000;

export function WhyChoose() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(2); // start on the featured "our difference" point
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const cur = benefits[active];

  useEffect(() => {
    if (paused || reduce || !inView) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % benefits.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [active, paused, reduce, inView]);

  return (
    <section className="relative overflow-x-clip bg-background py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#4f7bff]/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#e552ff]/[0.07] blur-[130px]" />

      <div ref={ref} className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-24">
          {/* ---------- left: heading + orbit visual ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "150px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-center lg:text-left"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Why ProspectOutreach</span>
            <h2 className="mt-3 font-syne text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-[2.6rem]">
              Built for{" "}
              <span className="bg-gradient-to-r from-[#8b6fff] to-[#c084fc] bg-clip-text text-transparent">revenue</span>,
              <br className="hidden sm:block" /> not activity metrics
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              Most outreach agencies report on emails sent. We focus on what your sales team actually needs — qualified
              conversations with the right decision-makers.
            </p>

            {/* orbit: five strengths feeding one qualified pipeline */}
            <div aria-hidden className="relative mx-auto mt-12 aspect-square w-[calc(100%-3.5rem)] max-w-[25rem]">
              <motion.div
                className="absolute inset-0 rounded-full border border-dashed border-white/[0.12]"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-[16%] rounded-full border border-white/[0.06]" />
              <div className="absolute inset-[32%] rounded-full bg-[#7c5cff]/10 blur-2xl" />
              {/* centre */}
              <div className="absolute inset-[31%] flex flex-col items-center justify-center rounded-full border border-white/10 bg-[#100c1f] text-center shadow-[0_0_60px_-10px_rgba(168,85,247,0.6)]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={active}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.3 }}
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${cur.gradient} text-white`}
                  >
                    <cur.icon className="h-5 w-5" strokeWidth={1.9} />
                  </motion.span>
                </AnimatePresence>
                <span className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">Qualified</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">pipeline</span>
              </div>
              {/* nodes */}
              {benefits.map((b, i) => {
                const angle = (i / benefits.length) * Math.PI * 2 - Math.PI / 2;
                const on = i === active;
                return (
                  <div
                    key={b.title}
                    className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                  >
                    {on && !reduce && (
                      <motion.span
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${b.gradient}`}
                        animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                      />
                    )}
                    <span
                      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 ${
                        on
                          ? `scale-110 bg-gradient-to-br ${b.gradient} text-white shadow-[0_12px_30px_-8px_rgba(168,85,247,0.9)] ring-1 ring-white/30`
                          : "border border-white/10 bg-[#0e0d14] text-white/45"
                      }`}
                    >
                      <b.icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ---------- right: expandable list ---------- */}
          <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <ul className="space-y-3">
              {benefits.map((b, i) => {
                const on = i === active;
                return (
                  <motion.li
                    key={b.title}
                    initial={{ opacity: 0, x: reduce ? 0 : 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "80px" }}
                    transition={{ delay: reduce ? 0 : i * 0.07, duration: 0.5, ease: EASE }}
                  >
                    <div
                      className={`rounded-[1.25rem] p-px transition-colors duration-500 ${
                        on ? `bg-gradient-to-r ${b.gradient}` : "bg-white/[0.07] hover:bg-white/[0.14]"
                      }`}
                    >
                      <div className={`relative overflow-hidden rounded-[calc(1.25rem-1px)] ${on ? "bg-[#100c1d]" : "bg-[#0c0b12]"}`}>
                        {on && <span aria-hidden className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full ${b.glow} opacity-20 blur-3xl`} />}
                        <button
                          type="button"
                          onClick={() => setActive(i)}
                          onPointerEnter={() => setActive(i)}
                          aria-expanded={on}
                          className="relative flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                        >
                          <span className={`font-syne text-sm font-bold tabular-nums ${on ? "text-white/70" : "text-white/25"}`}>0{i + 1}</span>
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                              on ? `bg-gradient-to-br ${b.gradient} text-white` : "border border-white/10 bg-white/[0.03] text-white/50"
                            }`}
                          >
                            <b.icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.9} />
                          </span>
                          <span className={`flex-1 text-[16px] font-bold transition-colors ${on ? "text-white" : "text-white/65"}`}>{b.title}</span>
                          {b.featured && (
                            <span className="hidden whitespace-nowrap rounded-full border border-[#a78bfa]/40 bg-[#7c5cff]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#c4b5fd] sm:inline">
                              Our difference
                            </span>
                          )}
                          <ChevronDown className={`h-4 w-4 shrink-0 text-white/40 transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {on && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: EASE }}
                              className="relative overflow-hidden"
                            >
                              <div className="px-5 pb-5 pl-[4.75rem] sm:px-6 sm:pl-[5.25rem]">
                                <p className="text-[14.5px] leading-relaxed text-white/70">{b.description}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {b.tags.map((t) => (
                                    <span
                                      key={t}
                                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] font-medium text-white/80"
                                    >
                                      <Check className="h-3 w-3 text-[#c4b5fd]" strokeWidth={3} />
                                      {t}
                                    </span>
                                  ))}
                                </div>
                                {/* auto-advance progress */}
                                {!reduce && (
                                  <div className="mt-5 h-[2px] overflow-hidden rounded-full bg-white/[0.06]">
                                    <motion.div
                                      key={`${active}-${paused}`}
                                      className={`h-full origin-left bg-gradient-to-r ${b.gradient}`}
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: paused ? 0 : 1 }}
                                      transition={{ duration: paused ? 0.2 : CYCLE_MS / 1000, ease: "linear" }}
                                    />
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button size="lg" className="group h-12 gap-2 px-6" asChild>
                <Link href="/contact">
                  Book a Strategy Call
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <p className="text-sm text-muted-foreground">Fewer, better conversations — with buyers ready to talk.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
