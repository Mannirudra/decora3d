import type { Metadata } from "next";
// Fonts are self-hosted (bundled at build) so the site works offline and
// makes no third-party request to Google Fonts.
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/900.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY } from "@/lib/content/company";

export const metadata: Metadata = {
  title: "Rudra Innovations | Engineering Possibilities",
  description:
    "Rudra Innovations — Premium engineering technology company delivering Product Design, CAD/CAM/CAE, Additive Manufacturing, Tool, Die & Mould Making, Industry 4.0, AI Vision Systems, and Automation Solutions.",
  keywords: [
    "Rudra Innovations",
    "Product Design",
    "Additive Manufacturing",
    "Sheet Metal Tool and Die",
    "Press Tool Design",
    "Injection Mould Manufacturer",
    "Industry 4.0",
    "AI Vision Systems",
    "CAD CAM CAE",
    "Engineering Consulting",
    "HydraSense",
    "Manufacturing Automation",
    "3D Printing",
    "Prototyping",
  ],
  authors: [{ name: "Rudra Innovations" }],
  openGraph: {
    title: "Rudra Innovations | Engineering Possibilities",
    description:
      "Premium engineering technology company — Product Design, Manufacturing, Automation & Industry 4.0 Solutions.",
    url: "https://www.rudrainnovations.com",
    siteName: "Rudra Innovations",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rudra Innovations | Engineering Possibilities",
    description:
      "Premium engineering technology company — Product Design, Manufacturing, Automation & Industry 4.0.",
  },
  // Set SITE_NOINDEX=1 on staging/preview domains so they don't compete
  // with rudrainnovations.com in search results.
  robots:
    process.env.SITE_NOINDEX === "1"
      ? { index: false, follow: false }
      : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Rudra Innovations",
              url: "https://www.rudrainnovations.com",
              description:
                "Premium engineering technology company delivering end-to-end engineering solutions from concept to creation.",
              logo: `${COMPANY.url}/brand/logo-on-light.svg`,
              email: COMPANY.email,
              telephone: COMPANY.phoneE164,
              address: {
                "@type": "PostalAddress",
                streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
                addressLocality: COMPANY.address.city,
                addressRegion: COMPANY.address.region,
                postalCode: COMPANY.address.postalCode,
                addressCountry: COMPANY.address.country,
              },
              areaServed: ["IN", "AE", "EU"],
              knowsAbout: COMPANY.verticals,
              offers: [
                {
                  "@type": "Offer",
                  name: "Product Design & Development",
                },
                {
                  "@type": "Offer",
                  name: "Additive Manufacturing",
                },
                {
                  "@type": "Offer",
                  name: "Press Tools, Dies & Injection Moulds",
                },
                {
                  "@type": "Offer",
                  name: "Industry 4.0 Solutions",
                },
                {
                  "@type": "Offer",
                  name: "AI Vision Systems",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-[#0A0A0A] text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
