import LegalBody from "@/components/legal-body";

export const metadata = {
  title: "Terms of Service",
  description: "Liv 1 Healthcare terms of service placeholder — telehealth consent, state availability, refund policy, and independent-provider terms drafted with counsel.",
  alternates: { canonical: "/terms" },
  robots: { index: false },
};

export default function TermsPage() { return <LegalBody kind="terms" />; }
