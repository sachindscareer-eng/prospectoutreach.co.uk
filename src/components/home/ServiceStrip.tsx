"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  ClipboardCheck,
  Crosshair,
  Mail,
  PhoneCall,
  Share2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/** Full service line-up, shown directly below the hero so visitors see the whole offer at a glance. */
const offer: { icon: LucideIcon; title: string; text: string; href: string; gradient: string }[] = [
  { icon: Mail, title: "Email marketing", text: "Targeted, deliverability-first campaigns", href: "/services", gradient: "from-[#4f7bff] to-[#6d6bff]" },
  { icon: CalendarCheck, title: "Appointment setting", text: "Qualified meetings in your calendar", href: "/services", gradient: "from-[#5f6bff] to-[#7c5cff]" },
  { icon: PhoneCall, title: "Tele-verified leads", text: "Human-checked before delivery", href: "/services#qualification", gradient: "from-[#7c5cff] to-[#9459ff]" },
  { icon: Crosshair, title: "ABM campaigns", text: "Personalised outreach to key accounts", href: "/services#abm", gradient: "from-[#9459ff] to-[#a855f7]" },
  { icon: Share2, title: "Content syndication", text: "Your content in front of real buyers", href: "/services#syndication", gradient: "from-[#a855f7] to-[#c04cf5]" },
  { icon: TrendingUp, title: "MQL & SQL generation", text: "Leads ready for marketing and sales", href: "/services#qualification", gradient: "from-[#c04cf5] to-[#e552ff]" },
  { icon: ClipboardCheck, title: "BANT-qualified leads", text: "Budget, authority, need and timeline", href: "/services#qualification", gradient: "from-[#e552ff] to-[#ff7ab8]" },
];

export function ServiceStrip() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="offer-heading" className="relative bg-background pb-6 pt-14 sm:pt-16">
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">What we deliver</span>
            <h2 id="offer-heading" className="mt-2 font-syne text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Full-funnel B2B demand generation,{" "}
              <span className="bg-gradient-to-r from-[#8b6fff] to-[#c084fc] bg-clip-text text-transparent">end to end</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#c084fc] transition-colors hover:text-white"
          >
            View all services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {offer.map((o, i) => (
            <motion.li
              key={o.title}
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ delay: reduce ? 0 : i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={i === offer.length - 1 ? "col-span-2 sm:col-span-1 lg:col-span-1" : ""}
            >
              <Link
                href={o.href}
                data-spotlight
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0d14] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#7c5cff]/45 hover:shadow-[0_18px_44px_-22px_rgba(124,92,255,0.7)]"
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r ${o.gradient} transition-transform duration-500 group-hover:scale-x-100`}
                />
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${o.gradient} text-white shadow-lg ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                >
                  <o.icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span className="mt-3.5 text-[14.5px] font-bold leading-snug text-foreground">{o.title}</span>
                <span className="mt-1 text-[12.5px] leading-snug text-muted-foreground">{o.text}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
