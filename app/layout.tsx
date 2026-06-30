import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://fixright.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FixRight | Trusted Electricians, Plumbers & Pros in Chennai & Kumbakonam",
    template: "%s | FixRight",
  },
  description:
    "Tell us the problem, we'll handle the rest. FixRight sends verified, company-assigned electricians, plumbers, PVC installers, welders and photographers to your home, apartment or hotel in Chennai and Kumbakonam.",
  keywords: [
    "electrician Chennai",
    "plumber Chennai",
    "PVC work Kumbakonam",
    "welding fabrication Chennai",
    "home services Chennai",
    "wedding photographer Kumbakonam",
  ],
  openGraph: {
    title: "FixRight | Tell us the problem. We'll handle the rest.",
    description:
      "Verified, company-assigned professionals for electrical, plumbing, PVC, welding and photography in Chennai & Kumbakonam.",
    url: siteUrl,
    siteName: "FixRight",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FixRight | Home Services You Can Trust",
    description: "Verified professionals for electrical, plumbing, PVC, welding & photography.",
  },
  robots: { index: true, follow: true },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "FixRight",
  description:
    "Company-assigned, verified professionals for electrical, plumbing, PVC work, welding and photography in Chennai and Kumbakonam.",
  url: siteUrl,
  areaServed: [
    { "@type": "City", name: "Chennai" },
    { "@type": "City", name: "Kumbakonam" },
  ],
  telephone: "+91-90000-12345",
  priceRange: "₹₹",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "1240",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
