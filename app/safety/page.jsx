import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, SafetyDisclaimer, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";

export const metadata = {
  title: "Safety & Medical Review Standards",
  description: "How medical decisions are made: structured screening, contraindication flags, five possible outcomes, lab requirements, and honest advertising standards.",
  alternates: { canonical: "/safety" },
  openGraph: { title: "Safety & Medical Review | VitalPath Health", description: "Built around the provider's judgment — not around a sale.", url: "/safety" },
};

const trail = [["/", "Home"], [null, "Safety & medical review"]];
const ITEMS = [
  ["Every patient is screened", "Structured intake covers medications, allergies, pregnancy/breastfeeding status, and history including cancer, endocrine disorders, pancreatitis, gallbladder disease, GI disease, kidney and liver disease, psychiatric history, and eating-disorder history."],
  ["Contraindications are flagged, not hidden", "Risk flags are surfaced prominently in the provider's chart view so nothing is buried in a form."],
  ["Five possible outcomes", "Not eligible · needs more information · lifestyle plan only · prescription considered · follow-up required. Declining care is a normal, expected outcome when treatment isn't appropriate."],
  ["Labs matter", "Providers may require baseline or follow-up labs before or during any treatment."],
  ["Clear escalation", "Patients with red-flag symptoms are directed to in-person or emergency care. This platform does not replace emergency care or primary care."],
  ["Honest advertising", "We do not promise prescriptions, outcomes, or results. Compounded medications are not FDA-approved and may not be appropriate for every patient."],
];

export default function SafetyPage() {
  return (
    <Section style={{ maxWidth: 860 }}>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Safety & medical review</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4.5vw,44px)" }}>Built around the provider&apos;s judgment — not around a sale</H1>
      <Sub>Our role is coordination: education, intake, scheduling, and follow-up. Medical decisions belong entirely to independent, state-licensed clinicians.</Sub>
      <div style={{ display: "grid", gap: 14, marginTop: 28 }}>
        {ITEMS.map(([t, d]) => (
          <Card key={t} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ width: 10, height: 10, borderRadius: 99, background: T.teal, marginTop: 7, flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 700, color: T.navy, fontSize: 15.5 }}>{t}</div>
              <div style={{ fontSize: 14, color: T.slate, marginTop: 6, lineHeight: 1.65 }}>{d}</div>
            </div>
          </Card>
        ))}
      </div>
      <SafetyDisclaimer style={{ marginTop: 22 }} />
    </Section>
  );
}
