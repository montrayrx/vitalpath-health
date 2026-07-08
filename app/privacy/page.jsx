import LegalBody from "@/components/legal-body";

export const metadata = {
  title: "Privacy Policy",
  description: "Liv 1 Healthcare privacy policy placeholder — final HIPAA notice of privacy practices, data handling, retention, and patient rights drafted with counsel.",
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

export default function PrivacyPage() { return <LegalBody kind="privacy" />; }
