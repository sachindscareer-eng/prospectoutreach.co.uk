"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ClipboardCheck,
  Crosshair,
  Mail,
  PhoneCall,
  Share2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/** Full service line-up (shown right below the logo slider) so visitors see the whole offer at a glance. */
const offer: { icon: LucideIcon; title: string; text: string; href: string; from: string; to: string }[] = [
  { icon: Mail, title: "Email marketing", text: "Targeted, deliverability-first campaigns that reach real inboxes.", href: "/services", from: "#4f7bff", to: "#6d6bff" },
  { icon: CalendarCheck, title: "Appointment setting", text: "Qualified sales meetings booked straight into your calendar.", href: "/services", from: "#5b6cff", to: "#7c5cff" },
  { icon: PhoneCall, title: "Tele-verified leads", text: "Every lead human-checked on a call before delivery.", href: "/services#qualification", from: "#7c5cff", to: "#9459ff" },
  { icon: Crosshair, title: "ABM campaigns", text: "Personalised, multi-touch outreach to your key accounts.", href: "/services#abm", from: "#9459ff", to: "#a855f7" },
  { icon: Share2, title: "Content syndication", text: "Your whitepapers and guides in front of the right buyers.", href: "/services#syndication", from: "#a855f7", to: "#c04cf5" },
  { icon: TrendingUp, title: "MQL & SQL generation", text: "Leads ready for marketing nurture and sales conversations.", href: "/services#qualification", from: "#c04cf5", to: "#e552ff" },
  { icon: ClipboardCheck, title: "BANT-qualified leads", text: "Checked for budget, authority, need and timeline.", href: "/services#qualification", from: "#e552ff", to: "#ff7ab8" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceStrip() {
  const reduce = useReducedMotion();
  const rise = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "100px" },
    transition: { delay: reduce ? 0 : i * 0.06, duration: 0.55, ease: EASE },
  });

  return (
    <section aria-labelledby="offer-heading" className="relative overflow-hidden bg-background py-16 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c5cff]/[0.07] blur-[120px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* intro tile */}
          <motion.li {...rise(0)} className="sm:col-span-2 lg:col-span-1">
            <div className="relative h-full rounded-[1.4rem] bg-gradient-to-br from-[#7c5cff] via-[#a855f7] to-[#e552ff] p-px shadow-[0_24px_60px_-30px_rgba(168,85,247,0.9)]">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.4rem-1px)] bg-[#100c1f] p-6">
                <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#a855f7]/30 blur-3xl" />
                <div className="pointer-events-none absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
                <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-[#c4b5fd]">What we deliver</span>
                <h2 id="offer-heading" className="relative mt-3 font-syne text-[1.6rem] font-bold leading-[1.15] tracking-tight text-white">
                  Full-funnel B2B demand generation,{" "}
                  <span className="bg-gradient-to-r from-[#a78bfa] to-[#f0abfc] bg-clip-text text-transparent">end to end</span>
                </h2>
                <p className="relative mt-3 text-[13.5px] leading-relaxed text-white/60">
                  Seven services, one team: from first touch to a qualified, quality-checked lead.
                </p>
                <Link
                  href="/services"
                  className="group relative mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#14102a] transition-all hover:gap-3 hover:shadow-[0_10px_30px_-8px_rgba(255,255,255,0.5)] max-lg:mt-6"
                >
                  View all services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.li>

          {offer.map((o, i) => (
            <motion.li key={o.title} {...rise(i + 1)}>
              <Link
                href={o.href}
                data-spotlight
                style={{ ["--from" as string]: o.from, ["--to" as string]: o.to }}
                className="group relative flex h-full min-h-[12.5rem] flex-col overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_22px_50px_-26px_var(--to)]"
              >
                {/* colour wash that rises on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                  style={{ background: `radial-gradient(80% 100% at 50% 100%, ${o.to}2e, transparent 70%)` }}
                />
                <span aria-hidden className="pointer-events-none absolute right-5 top-4 font-syne text-3xl font-bold text-white/[0.05] transition-colors group-hover:text-white/[0.1]">
                  0{i + 1}
                </span>

                <span className="relative flex h-12 w-12 items-center justify-center">
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-2xl opacity-50 blur-md transition-opacity duration-300 group-hover:opacity-90"
                    style={{ background: `linear-gradient(135deg, ${o.from}, ${o.to})` }}
                  />
                  <span
                    className="relative flex h-12 w-12 items-center justify-center rounded-2xl text-white ring-1 ring-white/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${o.from}, ${o.to})` }}
                  >
                    <o.icon className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.9} />
                  </span>
                </span>

                <span className="relative mt-5 flex items-center justify-between gap-2">
                  <span className="text-[16px] font-bold leading-snug text-white">{o.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 -translate-x-1 translate-y-1 text-white/40 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-white group-hover:opacity-100" />
                </span>
                <span className="relative mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{o.text}</span>

                <span
                  aria-hidden
                  className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${o.from}, ${o.to})` }}
                />
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
