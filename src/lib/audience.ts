/**
 * Audience Reach page data (single source of truth).
 * `reach` is the displayed figure and `millions` drives the bar widths: update both together.
 * TODO(client): confirm the per-function figures against our own database before each refresh.
 */
export type AudienceFunction = {
  slug: string;
  name: string;
  reach: string;
  millions: number;
  summary: string;
  titles: string[];
  topics: string[];
};

/** Matches the network size quoted on the Services and About pages. */
export const TOTAL_MILLIONS = "150";
export const TOTAL_COUNTRIES = "170";

export const audienceFunctions: AudienceFunction[] = [
  {
    slug: "information-technology",
    name: "Information Technology",
    reach: "49M+",
    millions: 49,
    summary: "The people who evaluate, buy and run technology, from infrastructure to security.",
    titles: ["CIO / CTO", "CISO", "IT Director", "Infrastructure Manager", "Security Architect", "DevOps Lead"],
    topics: ["Cloud", "Cybersecurity", "Data", "Networking", "Remote work"],
  },
  {
    slug: "sales",
    name: "Sales",
    reach: "29M+",
    millions: 29,
    summary: "Revenue leaders and the teams choosing the tools and partners that help them sell.",
    titles: ["Chief Revenue Officer", "VP of Sales", "Sales Director", "Head of Business Development", "Sales Operations Manager"],
    topics: ["Sales operations", "CRM", "Social selling", "Enablement", "Forecasting"],
  },
  {
    slug: "marketing",
    name: "Marketing",
    reach: "28M+",
    millions: 28,
    summary: "Brand, demand and digital leaders who own pipeline targets and marketing budgets.",
    titles: ["CMO", "VP of Marketing", "Head of Demand Generation", "Digital Marketing Manager", "Marketing Operations Manager"],
    topics: ["Demand generation", "ABM", "Content", "Automation", "Analytics"],
  },
  {
    slug: "human-resources",
    name: "Human Resources",
    reach: "19M+",
    millions: 19,
    summary: "People leaders responsible for hiring, retention, benefits and HR technology.",
    titles: ["CHRO", "HR Director", "Head of Talent Acquisition", "HR Business Partner", "Compensation & Benefits Manager"],
    topics: ["Recruitment", "Employee engagement", "Payroll", "Benefits", "HR tech"],
  },
  {
    slug: "finance",
    name: "Finance",
    reach: "13M+",
    millions: 13,
    summary: "Budget holders and controllers who sign off spend and manage risk.",
    titles: ["CFO", "Finance Director", "Financial Controller", "Head of FP&A", "Risk Manager"],
    topics: ["Risk", "Automation", "Analytics", "Compliance", "Accounting"],
  },
  {
    slug: "business-leaders",
    name: "Business Leaders",
    reach: "3M+",
    millions: 3,
    summary: "Owners and C-level executives who set direction and make the final call.",
    titles: ["CEO", "Founder / Owner", "Managing Director", "COO", "President"],
    topics: ["Strategy", "Growth", "Risk", "Leadership", "Transformation"],
  },
  {
    slug: "supply-chain",
    name: "Supply Chain",
    reach: "2M+",
    millions: 2,
    summary: "Logistics, procurement and operations teams that keep goods moving.",
    titles: ["Supply Chain Director", "Head of Procurement", "Logistics Manager", "Warehouse Manager", "Demand Planner"],
    topics: ["Logistics", "Procurement", "Materials", "Forecasting", "Fleet"],
  },
  {
    slug: "learning-development",
    name: "Learning & Development",
    reach: "1.1M+",
    millions: 1.1,
    summary: "Training and capability leads who build skills across the workforce.",
    titles: ["Head of L&D", "Training Manager", "Learning Technologist", "Instructional Designer"],
    topics: ["LMS", "Microlearning", "Workplace safety", "Upskilling", "Onboarding"],
  },
  {
    slug: "customer-experience",
    name: "Customer Experience",
    reach: "950K+",
    millions: 0.95,
    summary: "Service and success leaders focused on retention and customer loyalty.",
    titles: ["Chief Customer Officer", "Head of CX", "Contact Centre Manager", "Customer Success Manager"],
    topics: ["Contact centre", "Loyalty", "Help desk", "Self-service", "Retention"],
  },
  {
    slug: "other-functions",
    name: "Other Functions",
    reach: "15M+",
    millions: 15,
    summary: "Specialist audiences outside the core functions, available on request.",
    titles: ["Operations Manager", "Legal Counsel", "Facilities Manager", "Public Sector Manager", "Engineering Manager"],
    topics: ["Government", "Transportation", "Legal", "Facilities", "Engineering"],
  },
];

export const audienceFaqs = [
  {
    q: "Can I target a specific job title or industry?",
    a: "Yes. Audiences can be filtered by job title, function, industry, company size and location, so your campaign only reaches people who match your ideal customer profile.",
  },
  {
    q: "Are the figures on this page exact?",
    a: "They are rounded estimates of professionals by job function and they change as the database is updated. We share a count for your exact criteria before a campaign starts.",
  },
  {
    q: "How do I get a count for my own target audience?",
    a: "Send us your target job titles, industries, company sizes and countries through the contact page, and our team will come back with an estimated reach.",
  },
  {
    q: "How is the audience used in a campaign?",
    a: "We use it to build target lists for account-based marketing, content syndication, intent-based programmes and appointment setting, depending on your goal.",
  },
];
