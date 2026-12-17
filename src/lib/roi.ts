/** Pure ROI maths for the calculator. Percentages are whole numbers (5 = 5%). */
export type RoiInputs = { spend: number; leads: number; conversion: number; dealValue: number };
export type Uplift = { leads: number; conversion: number };
export type RoiMetrics = {
  leads: number;
  conversion: number;
  deals: number;
  revenue: number;
  /** null when there is nothing to divide by */
  costPerLead: number | null;
  costPerDeal: number | null;
  roi: number | null;
};

function metrics({ spend, leads, conversion, dealValue }: RoiInputs): RoiMetrics {
  const deals = (leads * conversion) / 100;
  const revenue = deals * dealValue;
  return {
    leads,
    conversion,
    deals,
    revenue,
    costPerLead: leads > 0 ? spend / leads : null,
    costPerDeal: deals > 0 ? spend / deals : null,
    roi: spend > 0 ? ((revenue - spend) / spend) * 100 : null,
  };
}

/** Same spend before and after; only lead volume and conversion rate improve. */
export function calculateRoi(inputs: RoiInputs, uplift: Uplift) {
  const current = metrics(inputs);
  const projected = metrics({
    ...inputs,
    leads: inputs.leads * (1 + uplift.leads / 100),
    conversion: Math.min(100, inputs.conversion * (1 + uplift.conversion / 100)),
  });
  return {
    current,
    projected,
    revenueGain: projected.revenue - current.revenue,
    extraLeads: projected.leads - current.leads,
    extraDeals: projected.deals - current.deals,
    roiGain: current.roi === null || projected.roi === null ? null : projected.roi - current.roi,
  };
}

export const roiFaqs = [
  {
    q: "How is lead generation ROI calculated?",
    a: "ROI is revenue minus spend, divided by spend, shown as a percentage. Revenue is your monthly leads multiplied by your lead-to-deal conversion rate and your average deal value.",
  },
  {
    q: "What do the improvement scenarios mean?",
    a: "They are assumptions you can change, not promised results. Each scenario raises lead volume and conversion rate by a set percentage while your monthly spend stays the same.",
  },
  {
    q: "Which conversion rate should I enter?",
    a: "Use the percentage of leads that become paying customers. If 100 leads usually produce 5 new customers, enter 5.",
  },
  {
    q: "Does the calculator store my numbers?",
    a: "No. The calculation runs in your browser and the figures you enter are not sent to us.",
  },
];
