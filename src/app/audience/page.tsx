import type { Metadata } from "next";
import { audienceFaqs } from "@/lib/audience";
import { AudienceContent } from "./AudienceContent";

const SITE_URL = "https://prospectoutreach.co.uk";
const PAGE_URL = `${SITE_URL}/audience`;
const title = "B2B Audience Reach: 150M+ Professionals";
const description =
  "Explore our global B2B audience of 150M+ professionals in 170+ countries across IT, sales, marketing, HR, finance, supply chain and more.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["B2B audience reach", "B2B database", "decision-maker audience", "B2B audience by job function", "B2B contact data"],
  alternates: { canonical: PAGE_URL },
  openGraph: { title: `${title} | ProspectOutreach`, description, url: PAGE_URL, type: "website" },
  twitter: { card: "summary_large_image", title: `${title} | ProspectOutreach`, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: audienceFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Audience Reach", item: PAGE_URL },
      ],
    },
  ],
};

export default function AudiencePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AudienceContent />
    </>
  );
}
