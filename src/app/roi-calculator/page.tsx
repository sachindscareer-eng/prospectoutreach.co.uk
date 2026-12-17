import type { Metadata } from "next";
import { roiFaqs } from "@/lib/roi";
import { RoiContent } from "./RoiContent";

const SITE_URL = "https://prospectoutreach.co.uk";
const PAGE_URL = `${SITE_URL}/roi-calculator`;
const title = "B2B Lead Generation ROI Calculator";
const description =
  "Free B2B lead generation ROI calculator. Enter your spend, lead volume, conversion rate and deal value to estimate extra revenue, ROI and cost per lead.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["lead generation ROI calculator", "B2B ROI calculator", "cost per lead calculator", "demand generation ROI", "marketing ROI calculator"],
  alternates: { canonical: PAGE_URL },
  openGraph: { title: `${title} | ProspectOutreach`, description, url: PAGE_URL, type: "website" },
  twitter: { card: "summary_large_image", title: `${title} | ProspectOutreach`, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#app`,
      name: title,
      description,
      url: PAGE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: roiFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "ROI Calculator", item: PAGE_URL },
      ],
    },
  ],
};

export default function RoiCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RoiContent />
    </>
  );
}
