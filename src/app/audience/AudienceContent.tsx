"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Crown,
  Filter,
  GraduationCap,
  Headphones,
  Layers,
  Megaphone,
  Send,
  Server,
  TrendingUp,
  Truck,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/interactive";
import { CtaPanel, FaqList, PageHero } from "@/components/PageSections";
import {
  audienceFaqs,
  audienceFunctions,
  TOTAL_COUNTRIES,
  TOTAL_MILLIONS,
  type AudienceFunction,
} from "@/lib/audience";

const EASE = [0.22, 1, 0.36, 1] as const;

const ICONS: Record<string, LucideIcon> = {
  "information-technology": Server,
  sales: TrendingUp,
  marketing: Megaphone,
  "human-resources": Users,
  finance: Banknote,
  "business-leaders": Crown,
  "supply-chain": Truck,
  "learning-development": GraduationCap,
  "customer-experience": Headphones,
  "other-functions": Layers,
};

const MAX = Math.max(...audienceFunctions.map((f) => f.millions));

const steps = [
  { icon: Filter, title: "Define", text: "Share your ideal customer profile: job titles, industries, company sizes and locations." },
  { icon: BadgeCheck, title: "Validate", text: "We build the matching audience and check contact data before any outreach begins." },
  { icon: Send, title: "Engage", text: "Your campaign reaches that audience through ABM, content syndication or direct outreach." },
];

function DetailsDialog({ item, onClose }: { item: AudienceFunction; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const Icon = ICONS[item.slug] ?? Layers;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      // keep keyboard focus inside the dialog
      const els = panelRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!els?.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="audience-dialog-title"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="relative max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#8b5cf6]/40 bg-[#0d0b18] p-6 shadow-[0_30px_90px_-20px_rgba(124,92,255,0.6)] sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <X className="h-4 w-4" />
        </button>
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c5cff] to-[#e552ff] text-white">
          <Icon className="h-5 w-5" />
        </span>
        <h2 id="audience-dialog-title" className="mt-5 font-syne text-2xl font-bold text-white">
          {item.name}
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#b59cff]">{item.reach} professionals</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>

        <h3 className="mt-6 text-sm font-semibold text-white">Typical job titles</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {item.titles.map((t) => (
            <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-foreground/85">
              {t}
            </li>
          ))}
        </ul>
        <h3 className="mt-6 text-sm font-semibold text-white">Topics they follow</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.topics.join(", ")}</p>

        <Button className="group mt-7 h-12 w-full gap-2" asChild>
          <Link href="/contact">
            Request a count for this audience
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </motion.div>
    </div>,
    document.body
  );
}

export function AudienceContent() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<AudienceFunction | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <div className="relative overflow-hidden">
      <PageHero
        eyebrow="Audience reach"
        title="Reach the people who"
        highlight="actually buy"
        intro="Explore our global B2B audience by job function, then tell us exactly who you want in front of your message."
      >
        <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-3 divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] py-6 backdrop-blur">
          {[
            { value: TOTAL_MILLIONS, suffix: "M+", label: "Professionals" },
            { value: TOTAL_COUNTRIES, suffix: "+", label: "Countries" },
            { value: String(audienceFunctions.length), suffix: "", label: "Job functions" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-2">
              <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
              <dd className="font-syne text-3xl font-extrabold text-white sm:text-5xl">
                <CountUp value={s.value} />
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="bg-background py-16 sm:py-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-syne text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Audience by job function</h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Select a function to see the job titles and topics behind the number.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audienceFunctions.map((f, i) => {
              const Icon = ICONS[f.slug] ?? Layers;
              return (
                <motion.li
                  key={f.slug}
                  initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "120px" }}
                  transition={{ delay: (i % 3) * 0.06, duration: 0.5, ease: EASE }}
                  // ten cards in three columns: the last one fills its row
                  className={i === audienceFunctions.length - 1 ? "sm:col-span-2 lg:col-span-3" : undefined}
                >
                  <button
                    type="button"
                    data-spotlight
                    aria-haspopup="dialog"
                    onClick={() => setSelected(f)}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e0d14] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#7c5cff]/45 hover:shadow-[0_20px_50px_-28px_rgba(124,92,255,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="flex w-full items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#a78bfa] transition-colors duration-300 group-hover:border-transparent group-hover:bg-[#7c5cff] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-syne text-4xl font-extrabold leading-none text-white">{f.reach}</span>
                    </span>
                    <span className="mt-5 text-lg font-semibold text-white">{f.name}</span>
                    <span className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.summary}</span>
                    <span className="mt-auto block w-full pt-5">
                      <span aria-hidden className="block h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-[#7c5cff] to-[#e552ff]"
                          style={{ width: `${Math.max(2, (f.millions / MAX) * 100)}%` }}
                        />
                      </span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#b59cff] transition-colors group-hover:text-white">
                        View details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Figures are rounded estimates and change as the database is updated.
          </p>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#08060f] py-16 sm:py-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mx-auto max-w-2xl text-center font-syne text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From a big number to your shortlist
          </h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-[#7c5cff]/40 pt-6">
                <s.icon className="h-6 w-6 text-[#a78bfa]" />
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList items={audienceFaqs} />
      <CtaPanel
        title="Want a count for your own market?"
        text="Send us your target titles, industries and countries, and we will estimate how many buyers we can reach."
        primary={{ href: "/contact", label: "Request a count" }}
        secondary={{ href: "/roi-calculator", label: "Estimate your ROI" }}
      />

      {selected && <DetailsDialog item={selected} onClose={close} />}
    </div>
  );
}
