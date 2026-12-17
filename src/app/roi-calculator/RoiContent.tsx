"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaPanel, FaqList, PageHero } from "@/components/PageSections";
import { calculateRoi, roiFaqs, type Uplift } from "@/lib/roi";
import { cn } from "@/lib/utils";

const CURRENCIES = { GBP: "£", USD: "$", EUR: "€" } as const;
type Currency = keyof typeof CURRENCIES;

const DEFAULTS = { spend: "10000", leads: "100", conversion: "5", dealValue: "5000" };
type Field = keyof typeof DEFAULTS;

const SCENARIOS: { name: string; uplift: Uplift }[] = [
  { name: "Conservative", uplift: { leads: 10, conversion: 10 } },
  { name: "Moderate", uplift: { leads: 30, conversion: 25 } },
  { name: "Ambitious", uplift: { leads: 50, conversion: 40 } },
];
const DEFAULT_UPLIFT = SCENARIOS[1].uplift;

const FIELDS: { key: Field; label: string; help: string; unit: "money" | "percent" | "count"; max: number }[] = [
  { key: "spend", label: "Monthly spend", help: "Total monthly lead generation budget", unit: "money", max: 1e9 },
  { key: "leads", label: "Leads per month", help: "Leads you generate today", unit: "count", max: 1e7 },
  { key: "conversion", label: "Conversion rate", help: "Leads that become customers", unit: "percent", max: 100 },
  { key: "dealValue", label: "Average deal value", help: "Revenue from one new customer", unit: "money", max: 1e9 },
];

const UPLIFT_SLIDERS = [
  { key: "leads", label: "More leads" },
  { key: "conversion", label: "Better conversion rate" },
] as const;

const num = (v: number, digits = 0) => v.toLocaleString("en-GB", { maximumFractionDigits: digits });

export function RoiContent() {
  const [values, setValues] = useState(DEFAULTS);
  const [currency, setCurrency] = useState<Currency>("GBP");
  const [uplift, setUplift] = useState<Uplift>(DEFAULT_UPLIFT);

  const errorFor = (f: (typeof FIELDS)[number]) => {
    const raw = values[f.key].trim();
    const n = Number(raw);
    if (!raw || !Number.isFinite(n)) return "Enter a number";
    if (n < 0) return "Enter 0 or more";
    if (n > f.max) return f.unit === "percent" ? "Enter 100 or less" : "This number is too large";
    return null;
  };
  const valid = FIELDS.every((f) => !errorFor(f));

  const result = calculateRoi(
    {
      spend: Number(values.spend),
      leads: Number(values.leads),
      conversion: Number(values.conversion),
      dealValue: Number(values.dealValue),
    },
    uplift
  );
  const { current, projected } = result;

  const money = (v: number | null) =>
    v === null
      ? "–"
      : v.toLocaleString("en-GB", { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 });
  const pct = (v: number | null, digits = 0) => (v === null ? "–" : `${num(v, digits)}%`);
  const show = (s: string) => (valid ? s : "–");

  const rows = [
    { label: "Leads per month", a: num(current.leads), b: num(projected.leads) },
    { label: "Conversion rate", a: pct(current.conversion, 2), b: pct(projected.conversion, 2) },
    { label: "New customers", a: num(current.deals, 1), b: num(projected.deals, 1) },
    { label: "Cost per lead", a: money(current.costPerLead), b: money(projected.costPerLead) },
    { label: "Cost per customer", a: money(current.costPerDeal), b: money(projected.costPerDeal) },
    { label: "Monthly revenue", a: money(current.revenue), b: money(projected.revenue) },
    { label: "Return on investment", a: pct(current.roi), b: pct(projected.roi) },
  ];

  const maxRevenue = Math.max(current.revenue, projected.revenue, 1);

  const reset = () => {
    setValues(DEFAULTS);
    setUplift(DEFAULT_UPLIFT);
    setCurrency("GBP");
  };

  return (
    <div className="relative overflow-hidden">
      <PageHero
        eyebrow="ROI calculator"
        title="See what better leads are"
        highlight="worth"
        intro="Enter your current numbers to estimate how more leads and a stronger conversion rate could change your monthly revenue."
      />

      <section className="bg-background py-12 sm:py-16">
        <div className="container mx-auto grid max-w-6xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          {/* inputs */}
          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            aria-label="Your numbers"
            className="min-w-0 rounded-3xl border border-white/10 bg-[#0e0d14] p-5 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-syne text-2xl font-bold text-white">Your numbers</h2>
              <div className="flex gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1" role="group" aria-label="Currency">
                {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    aria-pressed={currency === c}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      currency === c ? "bg-[#7c5cff] text-white" : "text-white/60 hover:text-white"
                    )}
                  >
                    {CURRENCIES[c]} {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {FIELDS.map((f) => {
                const error = errorFor(f);
                return (
                  <div key={f.key}>
                    <label htmlFor={`roi-${f.key}`} className="mb-1.5 block text-[13px] font-semibold text-foreground/85">
                      {f.label}
                    </label>
                    <div className="relative">
                      {f.unit === "money" && (
                        <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50">
                          {CURRENCIES[currency]}
                        </span>
                      )}
                      <input
                        id={`roi-${f.key}`}
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={f.max}
                        step="any"
                        value={values[f.key]}
                        onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                        aria-invalid={!!error}
                        aria-describedby={`roi-${f.key}-help`}
                        className={cn(
                          "w-full rounded-xl border bg-white/[0.03] py-3.5 pr-4 text-[15px] text-foreground outline-none transition-all focus:bg-white/[0.05] focus:ring-4 focus:ring-[#7c5cff]/15",
                          f.unit === "money" ? "pl-9" : "pl-4",
                          error ? "border-red-400/60" : "border-white/10 focus:border-[#8b6fff]/70"
                        )}
                      />
                      {f.unit === "percent" && (
                        <span aria-hidden className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 text-white/50">
                          %
                        </span>
                      )}
                    </div>
                    <p id={`roi-${f.key}-help`} className={cn("mt-1.5 text-xs", error ? "text-red-300" : "text-muted-foreground")}>
                      {error ?? f.help}
                    </p>
                  </div>
                );
              })}
            </div>

            <fieldset className="mt-8 border-t border-white/[0.08] pt-6">
              <legend className="sr-only">Expected improvement</legend>
              <p className="font-semibold text-white">Expected improvement</p>
              <p className="mt-1 text-xs text-muted-foreground">These are your assumptions. Pick a scenario or move the sliders.</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {SCENARIOS.map((s) => {
                  const on = s.uplift.leads === uplift.leads && s.uplift.conversion === uplift.conversion;
                  return (
                    <button
                      key={s.name}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setUplift(s.uplift)}
                      className={cn(
                        "rounded-xl border px-1 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-[13px]",
                        on ? "border-[#7c5cff] bg-[#7c5cff]/20 text-white" : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                      )}
                    >
                      {s.name}
                    </button>
                  );
                })}
              </div>
              {UPLIFT_SLIDERS.map((s) => (
                <div key={s.key} className="mt-5">
                  <div className="flex justify-between text-[13px]">
                    <label htmlFor={`uplift-${s.key}`} className="font-medium text-foreground/85">
                      {s.label}
                    </label>
                    <span className="font-semibold text-[#c4b5fd]">+{uplift[s.key]}%</span>
                  </div>
                  <input
                    id={`uplift-${s.key}`}
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={uplift[s.key]}
                    aria-valuetext={`${uplift[s.key]} percent`}
                    onChange={(e) => setUplift((u) => ({ ...u, [s.key]: Number(e.target.value) }))}
                    className="mt-2 w-full cursor-pointer accent-[#8b6fff]"
                  />
                </div>
              ))}
            </fieldset>

            <Button type="button" variant="outline" className="mt-7 gap-2" onClick={reset}>
              <RotateCcw className="h-4 w-4" /> Reset
            </Button>
          </form>

          {/* results */}
          <div className="min-w-0 rounded-3xl border border-[#8b5cf6]/40 bg-[#0d0b18] p-5 shadow-[0_30px_90px_-40px_rgba(124,92,255,0.75)] sm:p-8">
            <div aria-live="polite" aria-atomic="true">
              <h2 className="text-sm font-semibold text-[#b59cff]">Estimated extra revenue per month</h2>
              <p className="mt-2 break-words font-syne text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                {show(money(result.revenueGain))}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {valid
                  ? `That is ${money(result.revenueGain * 12)} over 12 months, at the same monthly spend.`
                  : "Check the highlighted fields to see your estimate."}
              </p>
            </div>

            <dl className="mt-7 grid grid-cols-3 gap-3 border-y border-white/[0.08] py-5">
              {[
                { label: "ROI change", value: result.roiGain === null ? "–" : `+${num(result.roiGain)} pts` },
                { label: "Extra leads", value: `+${num(result.extraLeads)}` },
                { label: "Extra customers", value: `+${num(result.extraDeals, 1)}` },
              ].map((s) => (
                <div key={s.label} className="flex min-w-0 flex-col-reverse justify-end">
                  <dt className="mt-1 text-xs text-muted-foreground">{s.label}</dt>
                  <dd className="break-words text-lg font-bold text-white sm:text-2xl">{show(s.value)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 space-y-4" aria-hidden>
              {[
                { label: "Revenue today", value: current.revenue, cls: "bg-white/25" },
                { label: "Projected revenue", value: projected.revenue, cls: "bg-gradient-to-r from-[#7c5cff] to-[#e552ff]" },
              ].map((b) => (
                <div key={b.label}>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-muted-foreground">{b.label}</span>
                    <span className="font-semibold text-white">{show(money(b.value))}</span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={cn("h-full rounded-full transition-[width] duration-500", b.cls)}
                      style={{ width: valid ? `${(b.value / maxRevenue) * 100}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <table className="mt-7 w-full text-sm">
              <caption className="sr-only">Current and projected monthly performance</caption>
              <thead>
                <tr className="border-b border-white/10 text-left text-xs text-muted-foreground">
                  <th scope="col" className="py-2 font-medium">Monthly</th>
                  <th scope="col" className="py-2 text-right font-medium">Today</th>
                  <th scope="col" className="py-2 text-right font-medium">Projected</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-b border-white/[0.06] last:border-0">
                    <th scope="row" className="py-2.5 pr-2 text-left font-normal text-foreground/80">
                      {r.label}
                    </th>
                    <td className="py-2.5 pl-2 text-right tabular-nums text-muted-foreground">{show(r.a)}</td>
                    <td className="py-2.5 pl-2 text-right font-semibold tabular-nums text-white">{show(r.b)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Button className="group mt-7 h-12 w-full gap-2" asChild>
              <Link href="/contact">
                Talk through these numbers
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              This is an illustration based on the figures and assumptions you enter. It is not a forecast or a guarantee of
              results.
            </p>
          </div>
        </div>
      </section>

      <FaqList items={roiFaqs} />
      <CtaPanel
        title="Ready to improve the inputs?"
        text="Tell us about your target market and we will suggest a plan to lift lead volume and quality."
        primary={{ href: "/contact", label: "Book a strategy call" }}
        secondary={{ href: "/audience", label: "Explore our audience" }}
      />
    </div>
  );
}
