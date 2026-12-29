"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Target, ShieldCheck, Workflow, TrendingUp, Phone, Check, X, ArrowRight } from "lucide-react";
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

export function WhyChoose() {
  const reduce = useReducedMotion();
  const EASE = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[#7c5cff]/8 blur-[120px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* header: copy left, legend right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "200px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left"
        >
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Why ProspectOutreach</span>
            <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built for{" "}
              <span className="bg-gradient-to-r from-[#8b6fff] to-[#c084fc] bg-clip-text text-transparent">revenue</span>,
              not activity metrics
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Most outreach agencies report on emails sent. We focus on what your sales team actually needs — qualified
              conversations with the right decision-makers.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-5 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-[13px]">
            <span className="flex items-center gap-2 text-white/50">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.07]">
                <X className="h-3 w-3" strokeWidth={3} />
              </span>
              Typical agency
            </span>
            <span className="h-4 w-px bg-white/15" />
            <span className="flex items-center gap-2 font-semibold text-white">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#7c5cff] to-[#e552ff]">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              ProspectOutreach
            </span>
          </div>
        </motion.div>

        {/* comparison board */}
        <div className="relative mt-12 overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0b0a12]">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.1]" />
          {/* highlighted "our" column background (desktop) */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] bg-gradient-to-b from-[#7c5cff]/[0.09] via-[#a855f7]/[0.05] to-[#e552ff]/[0.08] lg:block" />
          <div className="pointer-events-none absolute inset-y-0 right-[38%] hidden w-px bg-gradient-to-b from-transparent via-[#a855f7]/40 to-transparent lg:block" />

          {/* column labels */}
          <div className="relative hidden grid-cols-[1.15fr_0.95fr_38%] border-b border-white/[0.07] text-xs font-bold uppercase tracking-[0.16em] lg:grid">
            <span className="px-7 py-4 text-white/40">What matters</span>
            <span className="px-7 py-4 text-white/40">Typical outreach agency</span>
            <span className="flex items-center gap-2 px-7 py-4 text-[#c4b5fd]">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8b6fff] to-[#e552ff]" />
              With ProspectOutreach
            </span>
          </div>

          <ul className="relative divide-y divide-white/[0.06]">
            {benefits.map((b, i) => (
              <motion.li
                key={b.title}
                initial={{ opacity: 0, y: reduce ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "80px" }}
                transition={{ delay: reduce ? 0 : i * 0.08, duration: 0.5, ease: EASE }}
                data-spotlight
                className={`group relative grid gap-5 px-5 py-6 transition-colors duration-300 hover:bg-white/[0.025] sm:px-7 lg:grid-cols-[1.15fr_0.95fr_38%] lg:items-center lg:gap-0 lg:px-0 lg:py-7 ${
                  b.featured ? "bg-[#7c5cff]/[0.05]" : ""
                }`}
              >
                {/* hover accent bar */}
                <span
                  aria-hidden
                  className={`absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-gradient-to-b ${b.gradient} transition-opacity duration-300 ${
                    b.featured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* benefit */}
                <div className="flex items-start gap-4 lg:px-7">
                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                    <span aria-hidden className={`absolute inset-0 rounded-2xl ${b.glow} opacity-30 blur-md transition-opacity duration-300 group-hover:opacity-70`} />
                    <span
                      className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${b.gradient} text-white ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105`}
                    >
                      <b.icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-syne text-xs font-bold text-white/30">0{i + 1}</span>
                      <h3 className="text-[16.5px] font-bold text-white">{b.title}</h3>
                      {b.featured && (
                        <span className="whitespace-nowrap rounded-full border border-[#a78bfa]/40 bg-[#7c5cff]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#c4b5fd]">
                          Our difference
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{b.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {b.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11.5px] font-medium text-white/60">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* typical */}
                <div className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.015] p-3.5 lg:mx-7 lg:border-0 lg:bg-transparent lg:p-0">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-white/40">
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/30 lg:hidden">Typical agency</span>
                    <p className="text-[14px] leading-relaxed text-white/45">{b.typical}</p>
                  </div>
                </div>

                {/* ours */}
                <div className="flex items-start gap-3 rounded-xl border border-[#7c5cff]/25 bg-[#7c5cff]/[0.06] p-3.5 lg:mx-7 lg:border-0 lg:bg-transparent lg:p-0">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${b.gradient} text-white shadow-[0_6px_18px_-6px_rgba(168,85,247,0.9)] transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#c4b5fd] lg:hidden">ProspectOutreach</span>
                    <p className="text-[14.5px] font-medium leading-relaxed text-white/90">{b.ours}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>

          {/* result bar */}
          <div className="relative flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] bg-gradient-to-r from-[#4f7bff]/[0.08] via-[#a855f7]/[0.08] to-[#e552ff]/[0.1] px-6 py-5 text-center sm:flex-row sm:px-7 sm:text-left">
            <p className="text-[15px] text-white/75">
              <span className="font-semibold text-white">The result:</span> fewer, better conversations — with buyers who are
              ready to talk.
            </p>
            <Button className="group h-11 shrink-0 gap-2 px-5" asChild>
              <Link href="/contact">
                Book a Strategy Call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
