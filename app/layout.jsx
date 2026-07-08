import { Instrument_Serif, Figtree, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { DemoBanner, JsonLd } from "@/components/ui";
import { SITE_URL, SITE_NAME } from "@/lib/content";

const display = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-mono" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VitalPath Health | Provider-Guided Metabolic Wellness Telehealth in Texas",
    template: "%s | VitalPath Health",
  },
  description:
    "Provider-guided peptide and metabolic wellness care for Texas adults. Complete an intake, meet a licensed clinician, and receive a personalized plan if treatment is medically appropriate.",
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "Cash-pay telehealth care-coordination platform connecting Texas adults with independent licensed clinicians for metabolic wellness evaluations.",
  areaServed: { "@type": "State", name: "Texas" },
  medicalSpecialty: "https://schema.org/PrimaryCare",
  // NOTE: replace with verified NAP details, logo URL, and sameAs profiles before launch.
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={orgLd} />
        <DemoBanner />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
