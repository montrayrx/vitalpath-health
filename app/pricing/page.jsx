import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, Chip, LinkBtn, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";

export const metadata = {
  title: "Pricing: Transparent Cash-Pay Telehealth Fees",
  description: "Transparent cash-pay pricing: free eligibility check, $149 initial televisit, $79 follow-ups. Medication, if prescribed, is priced separately by the pharmacy.",
  alternates: { canonical: "/pricing" },
  openGraph: { title: "Pricing | VitalPath Health", description: "Transparent cash-pay pricing for each step of care.", url: "/pricing" },
};

const trail = [["/", "Home"], [null, "Pricing"]];
const PLANS = [
  { name: "Eligibility check", price: "Free", d: "3-minute screening to confirm state availability and basic fit. No account required.", cta: "Start now", to: "/eligibility", featured: false },
  { name: "Initial televisit", price: "$149", d: "Full intake review and a 20–30 minute video consultation with a licensed clinician. Charged whether or not a prescription is issued — you're paying for medical judgment, not medication.", cta: "Book a visit", to: "/schedule", featured: true },
  { name: "Follow-up visit", price: "$79", d: "Plan reviews, dose discussions, lab reviews, and check-ins.", cta: "See how it works", to: "/how-it-works", featured: false },
  { name: "Medication (if prescribed)", price: "Varies", d: "Priced by the licensed pharmacy and shown to you before payment. Proceeding is always your choice.", cta: "Pharmacy process", to: "/pharmacy-process", featured: false },
];

export default function PricingPage() {
  return (
    <Section wide>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Pricing · cash-pay, no insurance billed</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4.5vw,44px)" }}>Transparent pricing for each step</H1>
      <Sub>You pay for clinical services and — only if prescribed and only if you choose to proceed — pharmacy charges. Medication costs are never bundled into visit fees.</Sub>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16, marginTop: 30 }}>
        {PLANS.map((p) => (
          <Card key={p.name} style={{ border: p.featured ? `2px solid ${T.teal}` : `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 10 }}>
            {p.featured && <div><Chip tone="teal">Core service</Chip></div>}
            <div style={{ fontWeight: 700, color: T.navy, fontSize: 16 }}>{p.name}</div>
            <div className="vp-display" style={{ fontSize: 36, color: T.navy }}>{p.price}</div>
            <div style={{ fontSize: 13.5, color: T.slate, lineHeight: 1.6, flex: 1 }}>{p.d}</div>
            <div><LinkBtn href={p.to} kind={p.featured ? "accent" : "ghost"} small>{p.cta}</LinkBtn></div>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 20, fontSize: 13, color: T.slate, lineHeight: 1.65 }}>
        No subscriptions are required to receive a provider&apos;s decision. Prescription treatments are available only if a licensed provider determines they are medically appropriate.
      </div>
    </Section>
  );
}
