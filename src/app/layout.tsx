import { offices } from "@/lib/offices";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorGlow } from "@/components/CursorGlow";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { SpotlightTracker } from "@/components/interactive";
import { cn } from "@/lib/utils";

// Fonts are self-hosted (src/fonts) so the build never depends on fetching Google Fonts.
const roboto = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "../fonts/roboto-300.woff2", weight: "300", style: "normal" },
    { path: "../fonts/roboto-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/roboto-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/roboto-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/roboto-900.woff2", weight: "900", style: "normal" },
  ],
});

// Display font for big headings (still Roboto family for consistency)
const robotoCondensed = localFont({
  variable: "--font-syne",
  display: "swap",
  src: [
    { path: "../fonts/roboto-condensed-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/roboto-condensed-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/roboto-condensed-700.woff2", weight: "700", style: "normal" },
  ],
});

const SITE_URL = "https://prospectoutreach.co.uk";
const GOOGLE_TAG_ID = "GTM-PBK65ZLM";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "B2B Demand Generation Agency UK | ProspectOutreach",
    template: "%s | ProspectOutreach",
  },
  description:
    "ProspectOutreach is a B2B demand generation and sales outreach agency. Email marketing, ABM campaigns, content syndication, appointment setting and tele-verified, BANT-qualified MQL and SQL generation.",
  applicationName: "ProspectOutreach",
  authors: [{ name: "ProspectOutreach" }],
  keywords: [
    "b2b demand generation agency",
    "b2b lead generation agency",
    "sales outreach agency",
    "appointment setting",
    "cold email outreach",
    "LinkedIn outreach",
    "B2B SaaS lead generation",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "ProspectOutreach",
    title: "B2B Demand Generation Agency UK | ProspectOutreach",
    description:
      "B2B demand generation and sales outreach agency. We find best-fit buyers and book qualified meetings your team actually wants to show up to.",
    images: [
      {
        url: "/hero_section.jpg",
        width: 1600,
        height: 1000,
        alt: "ProspectOutreach — B2B demand generation agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "B2B Demand Generation Agency UK | ProspectOutreach",
    description:
      "B2B demand generation and sales outreach agency. Qualified meetings, not vanity metrics.",
    images: ["/hero_section.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      { url: "/icon.png?v=2", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/icon.png?v=2",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// Organization + WebSite JSON-LD (valid site-wide)
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "ProspectOutreach",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      description:
        "B2B demand generation and sales outreach agency delivering email marketing, ABM campaigns, content syndication, appointment setting and tele-verified, BANT-qualified leads.",
      sameAs: [
        "https://www.linkedin.com/company/prospectoutreach/",
        "https://www.instagram.com/prospectoutreach",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+447915378769",
          contactType: "sales",
          areaServed: ["GB", "US"],
          availableLanguage: ["en"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+919959953818",
          contactType: "sales",
          areaServed: ["IN"],
          availableLanguage: ["en"],
        },
      ],
      address: offices.map((o) => ({ "@type": "PostalAddress", ...o.schema })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "ProspectOutreach",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-GB",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={cn(roboto.variable, robotoCondensed.variable)}
    >
      <head>
        {/* Google tag (GTM-PBK65ZLM) — placed first in <head> on every page */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`,
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <ScrollProgress />
        <CursorGlow />
        <SpotlightTracker />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <NewsletterPopup />
      </body>
    </html>
  );
}
