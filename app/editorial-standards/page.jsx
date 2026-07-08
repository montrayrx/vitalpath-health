import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, SafetyDisclaimer, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";

export const metadata = {
  title: "How We Review Content: Editorial Standards",
  description: "Every Liv 1 Healthcare education article is clinically reviewed by a PharmD, sourced, dated, and screened against a prohibited-claims list before publication.",
  alternates: { canonical: "/editorial-standards" },
  openGraph: { title: "Editorial Standards | Liv 1 Healthcare", description: "How our educational content is written, reviewed, and compliance-checked.", url: "/editorial-standards" },
};

const trail = [["/", "Home"], ["/education", "Education"], [null, "How we review content"]];
const ITEMS = [
  ["Written for clarity, not conversion", "Articles are authored by the Liv 1 Healthcare Editorial Team to inform decisions — they never guarantee outcomes or present medication as the default answer."],
  ["Clinically reviewed", "Each article is clinically reviewed by Monty McMinn, PharmD, before publication and at least annually thereafter. Reviewer credentials are displayed on every article."],
  ["Sourced and dated", "Claims are supported by peer-reviewed or authoritative sources listed on each article, and every article displays its last-updated date."],
  ["Compliance-checked", "Content is screened against our prohibited-claims list: no promised prescriptions or outcomes, no FDA-approval claims for compounded medications, no dosing protocols, and no disease-cure claims."],
];

export default function EditorialPage() {
  return (
    <Section style={{ maxWidth: 720 }}>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Editorial standards</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>How we review content</H1>
      <Sub>Every educational article follows the same process before publication.</Sub>
      <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
        {ITEMS.map(([t, d]) => (
          <Card key={t}>
            <div style={{ fontWeight: 700, color: T.navy }}>{t}</div>
            <div style={{ fontSize: 14, color: T.slate, marginTop: 6, lineHeight: 1.65 }}>{d}</div>
          </Card>
        ))}
      </div>
      <SafetyDisclaimer style={{ marginTop: 20 }} />
    </Section>
  );
}
