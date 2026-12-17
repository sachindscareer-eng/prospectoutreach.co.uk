"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Centred dark hero shared by the Audience Reach and ROI Calculator pages. */
export function PageHero({
  eyebrow,
  title,
  highlight,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-[#06040d] pb-14 pt-[8.5rem] sm:pb-16 sm:pt-44">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-56 left-1/2 h-[30rem] w-[64rem] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-[#4f7bff]/30 via-[#a855f7]/30 to-[#e552ff]/25 blur-[130px]"
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7c5cff]/60 to-transparent" />
      <div className="container relative mx-auto px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#b59cff] backdrop-blur">
          {eyebrow}
        </span>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
          className="mx-auto mt-6 max-w-3xl font-syne text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl"
        >
          {title}{" "}
          <span className="bg-gradient-to-r from-[#8b6fff] via-[#b57bff] to-[#e552ff] bg-clip-text pr-[0.12em] italic text-transparent sm:whitespace-nowrap">
            {highlight}
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {intro}
        </motion.p>
        {children}
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#08060f] py-16 sm:py-20">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-syne text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Common questions
        </h2>
        <div className="mt-10 space-y-3">
          {items.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-white/10 bg-[#0e0d14] transition-colors open:border-[#7c5cff]/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-[#b59cff] transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaPanel({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#14102a] via-[#0e0b1c] to-[#1a0f24] p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-60 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7c5cff]/30 to-[#e552ff]/25 blur-[90px]" />
          <h2 className="relative font-syne text-3xl font-bold text-white">{title}</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-muted-foreground">{text}</p>
          <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" className="group h-12 gap-2 px-6" asChild>
              <Link href={primary.href}>
                {primary.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-6" asChild>
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
