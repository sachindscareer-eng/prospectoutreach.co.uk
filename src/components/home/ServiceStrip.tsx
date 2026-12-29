"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  PackageCheck,
  Sparkles,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Crosshair,
  Mail,
  PhoneCall,
  Share2,
  TrendingUp,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Full service line-up (shown right below the logo slider) as an auto-cycling showcase. */
const offer: {
  icon: LucideIcon;
  title: string;
  bestFor: string;
  receive: string;
  channel: string;
  text: string;
  points: string[];
  href: string;
  from: string;
  to: string;
}[] = [
  {
    icon: Mail,
    title: "Email marketing",
    bestFor: "Launching outbound or scaling replies",
    receive: "Replies and engaged prospects",
    channel: "Email",
    text: "Targeted, deliverability-first email campaigns that reach real inboxes and start real conversations.",
    points: ["Deliverability-first setup", "Persona-based personalisation", "Replies and engagement tracked"],
    href: "/services",
    from: "#4f7bff",
    to: "#6d6bff",
  },
  {
    icon: CalendarCheck,
    title: "Appointment setting",
    bestFor: "Sales teams that need a fuller calendar",
    receive: "Qualified, booked sales meetings",
    channel: "Meeting",
    text: "Multi-step outreach and follow-up that turns engaged prospects into qualified sales meetings.",
    points: ["Multi-step follow-up", "Qualified against your criteria", "Booked into your calendar"],
    href: "/services",
    from: "#5b6cff",
    to: "#7c5cff",
  },
  {
    icon: PhoneCall,
    title: "Tele-verified leads",
    bestFor: "Campaigns where lead accuracy matters most",
    receive: "Leads verified on a live call",
    channel: "Call",
    text: "Our team confirms every lead's details, relevance and interest on a call before it reaches you.",
    points: ["Live call verification", "Relevance and interest confirmed", "Verified before delivery"],
    href: "/services#qualification",
    from: "#7c5cff",
    to: "#9459ff",
  },
  {
    icon: Crosshair,
    title: "ABM campaigns",
    bestFor: "High-value and enterprise target accounts",
    receive: "Engaged buying committees",
    channel: "Account",
    text: "Personalised, multi-touch campaigns that engage the whole buying committee at your key accounts.",
    points: ["Target account list built with you", "Buying committee mapped", "Personalised multi-touch outreach"],
    href: "/services#abm",
    from: "#9459ff",
    to: "#a855f7",
  },
  {
    icon: Share2,
    title: "Content syndication",
    bestFor: "Whitepapers, reports and gated content",
    receive: "Content-engaged leads (CPL)",
    channel: "Content",
    text: "Your whitepapers, reports and guides distributed to the right professionals to generate engaged leads.",
    points: ["Filtered by industry, title and size", "Targeted distribution", "CPL-based models"],
    href: "/services#syndication",
    from: "#a855f7",
    to: "#c04cf5",
  },
  {
    icon: TrendingUp,
    title: "MQL & SQL generation",
    bestFor: "Aligning marketing and sales pipelines",
    receive: "MQLs and sales-ready SQLs",
    channel: "Pipeline",
    text: "Engagement-based MQLs for marketing and sales-ready SQLs for your reps, with a clear handover.",
    points: ["Engagement-based MQLs", "Sales-ready SQLs", "Agreed handover criteria"],
    href: "/services#qualification",
    from: "#c04cf5",
    to: "#e552ff",
  },
  {
    icon: ClipboardCheck,
    title: "BANT-qualified leads",
    bestFor: "Sales teams that want ready buyers",
    receive: "Leads that meet BANT criteria",
    channel: "BANT",
    text: "Every lead checked for budget, authority, need and timeline against your agreed campaign criteria.",
    points: ["Budget and authority confirmed", "Need and timeline checked", "Only qualified leads delivered"],
    href: "/services#qualification",
    from: "#e552ff",
    to: "#ff7ab8",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const CYCLE_MS = 4500;

export function ServiceStrip() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = offer[active];

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % offer.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [active, paused, reduce]);

  return (
    <section aria-labelledby="offer-heading" className="relative overflow-x-clip bg-gradient-to-b from-[#0a0a0f] via-[#09080d] to-[#08060f] py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-[#7c5cff]/[0.08] blur-[130px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "120px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">What we deliver</span>
          <h2 id="offer-heading" className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Full-funnel B2B demand generation,{" "}
            <span className="bg-gradient-to-r from-[#8b6fff] to-[#c084fc] bg-clip-text text-transparent">end to end</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Seven services, one team: from the first touch to a qualified, quality-checked lead.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "120px" }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          className="relative mt-12 overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0b0a12] shadow-[0_30px_80px_-45px_rgba(124,92,255,0.55)]"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" />
          <div className="relative grid lg:grid-cols-[22rem_1fr] xl:grid-cols-[24rem_1fr]">
            {/* ---------- service list ---------- */}
            <div
              role="tablist"
              aria-label="Our services"
              aria-orientation="vertical"
              className="flex gap-2 overflow-x-auto border-b border-white/[0.07] p-3 [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:border-b-0 lg:border-r lg:p-4"
            >
              {offer.map((o, i) => {
                const on = i === active;
                return (
                  <button
                    key={o.title}
                    type="button"
                    role="tab"
                    id={`offer-tab-${i}`}
                    aria-selected={on}
                    aria-controls="offer-panel"
                    onClick={() => setActive(i)}
                    onPointerEnter={() => setActive(i)}
                    className={cn(
                      "group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl px-3 py-2.5 text-left transition-colors duration-300 lg:w-full lg:py-3",
                      on ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="offer-active"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-0 rounded-2xl ring-1 ring-white/10"
                        style={{ background: `linear-gradient(90deg, ${o.from}26, transparent 85%)` }}
                      />
                    )}
                    <span
                      className={cn(
                        "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                        on ? "text-white shadow-lg" : "border border-white/10 bg-white/[0.03] text-white/55 group-hover:text-white"
                      )}
                      style={on ? { background: `linear-gradient(135deg, ${o.from}, ${o.to})` } : undefined}
                    >
                      <o.icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.9} />
                    </span>
                    <span
                      className={cn(
                        "relative whitespace-nowrap text-[14.5px] font-semibold transition-colors",
                        on ? "text-white" : "text-white/55 group-hover:text-white/85"
                      )}
                    >
                      {o.title}
                    </span>
                    <span className="relative ml-auto hidden font-syne text-xs font-bold text-white/25 lg:block">0{i + 1}</span>
                    {/* auto-advance progress */}
                    {on && !reduce && (
                      <motion.span
                        key={`${active}-${paused}`}
                        aria-hidden
                        className="absolute bottom-0 left-3 right-3 h-[2px] origin-left rounded-full"
                        style={{ background: `linear-gradient(90deg, ${o.from}, ${o.to})` }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0 : 1 }}
                        transition={{ duration: paused ? 0.2 : CYCLE_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* ---------- detail panel ---------- */}
            <div id="offer-panel" role="tabpanel" aria-labelledby={`offer-tab-${active}`} className="relative min-h-[24rem] overflow-hidden p-6 sm:p-10 xl:p-12">
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-[90px]"
                animate={{ background: `radial-gradient(circle, ${cur.to}55, transparent 70%)` }}
                transition={{ duration: 0.6 }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="relative grid items-center gap-10 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_1fr] xl:gap-12"
                >
                  <div>
                    <span className="relative inline-flex h-14 w-14 items-center justify-center">
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-2xl opacity-60 blur-lg"
                        style={{ background: `linear-gradient(135deg, ${cur.from}, ${cur.to})` }}
                      />
                      <span
                        className="relative flex h-14 w-14 items-center justify-center rounded-2xl text-white ring-1 ring-white/25"
                        style={{ background: `linear-gradient(135deg, ${cur.from}, ${cur.to})` }}
                      >
                        <cur.icon className="h-6 w-6" strokeWidth={1.9} />
                      </span>
                    </span>
                    <p className="mt-6 font-syne text-xs font-bold uppercase tracking-[0.2em] text-white/35">
                      Service 0{active + 1} / 0{offer.length}
                    </p>
                    <h3 className="mt-2 font-syne text-2xl font-bold text-white sm:text-[1.9rem]">{cur.title}</h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{cur.text}</p>
                    <ul className="mt-6 space-y-2.5">
                      {cur.points.map((p, i) => (
                        <motion.li
                          key={p}
                          initial={{ opacity: 0, x: reduce ? 0 : -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + i * 0.08, duration: 0.3 }}
                          className="flex items-center gap-2.5 text-[14px] font-medium text-white/85"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#c4b5fd]">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          {p}
                        </motion.li>
                      ))}
                    </ul>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {[
                        { icon: Sparkles, label: "Best for", value: cur.bestFor },
                        { icon: PackageCheck, label: "You receive", value: cur.receive },
                      ].map((f) => (
                        <div key={f.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                          <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
                            <f.icon className="h-3.5 w-3.5" style={{ color: cur.to }} />
                            {f.label}
                          </span>
                          <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-white/85">{f.value}</p>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={cur.href}
                      className="group mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_12px_30px_-12px_rgba(168,85,247,0.9)] transition-all hover:gap-3"
                      style={{ background: `linear-gradient(90deg, ${cur.from}, ${cur.to})` }}
                    >
                      Explore {cur.title.toLowerCase()}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {/* illustrative lead card: the service's steps tick off in turn */}
                  <div aria-hidden className="relative hidden md:block">
                    <div className="absolute -inset-3 rotate-3 rounded-3xl border border-white/[0.06] bg-white/[0.02]" />
                    <div className="relative rounded-3xl border border-white/10 bg-[#110f1b]/95 p-5 shadow-2xl backdrop-blur">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
                        <span>Lead journey</span>
                        <span className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2 py-0.5 normal-case tracking-normal text-white/60">
                          <cur.icon className="h-3 w-3" style={{ color: cur.to }} />
                          {cur.channel}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                          style={{ background: `linear-gradient(135deg, ${cur.from}, ${cur.to})` }}
                        >
                          <UserRound className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-white">Decision-maker</p>
                          <p className="flex items-center gap-1 text-[11.5px] text-white/45">
                            <Building2 className="h-3 w-3" />
                            ICP-matched account
                          </p>
                        </div>
                        <span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                          Verified
                        </span>
                      </div>
                      {/* stage tracker */}
                      <div className="mt-4 flex items-center gap-1.5">
                        {["Identified", "Engaged", "Qualified", "Delivered"].map((st, i) => (
                          <div key={st} className="flex-1">
                            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ background: `linear-gradient(90deg, ${cur.from}, ${cur.to})` }}
                                initial={{ width: reduce ? "100%" : "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ delay: 0.2 + i * 0.35, duration: 0.35, ease: "easeOut" }}
                              />
                            </div>
                            <p className="mt-1.5 text-center text-[10px] font-medium text-white/40">{st}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 space-y-2">
                        {cur.points.map((p, i) => (
                          <motion.div
                            key={p}
                            initial={{ opacity: 0.35 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.35 + i * 0.35, duration: 0.3 }}
                            className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2"
                          >
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.45 + i * 0.35, type: "spring", stiffness: 400, damping: 18 }}
                              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#06140d]"
                            >
                              <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                            </motion.span>
                            <span className="truncate text-[12px] text-white/70">{p}</span>
                          </motion.div>
                        ))}
                      </div>
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45 + cur.points.length * 0.35, duration: 0.3 }}
                        className="mt-4 flex items-center justify-between rounded-xl px-3 py-2 text-[12px] font-semibold text-white"
                        style={{ background: `linear-gradient(90deg, ${cur.from}40, ${cur.to}26)` }}
                      >
                        Ready for your sales team
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
