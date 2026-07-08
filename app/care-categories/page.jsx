import { T, CATEGORIES } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, Chip, LinkBtn, SafetyDisclaimer, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";

export const metadata = {
  title: "Treatment Categories: Provider-Reviewed Areas of Care",
  description: "Educational care areas — weight management, metabolic health, recovery, healthy aging, performance — reviewed by licensed clinicians. Not a product catalog.",
  alternates: { canonical: "/care-categories" },
  openGraph: { title: "Treatment Categories | Liv 1 Healthcare", description: "Educational care areas reviewed by licensed clinicians — not a product catalog.", url: "/care-categories" },
};

const trail = [["/", "Home"], [null, "Care categories"]];

export default function CategoriesPage() {
  return (
    <Section wide>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Treatment categories</Eyebrow>
      <H1 style={{ fontSize: "clamp(30px,4.5vw,46px)" }}>Educational care areas, reviewed by clinicians</H1>
      <Sub>These are areas of care, not products to purchase. Any prescription option is discussed, selected, or declined by your licensed provider based on your individual history.</Sub>
      <div style={{ display: "grid", gap: 16, marginTop: 30 }}>
        {CATEGORIES.map((c) => (
          <Card key={c.id} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            <div>
              <Chip tone="teal">{c.tag}</Chip>
              <div className="vp-display" style={{ fontSize: 26, color: T.navy, marginTop: 10 }}>{c.name}</div>
              <div style={{ color: T.slate, fontSize: 14.5, lineHeight: 1.65, marginTop: 8 }}>{c.desc}</div>
              <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <LinkBtn href="/eligibility" kind="accent" small>Check eligibility</LinkBtn>
                <LinkBtn href="/how-it-works" kind="ghost" small>See the process</LinkBtn>
              </div>
            </div>
            <div style={{ background: "#F3F7F9", borderRadius: 14, padding: 18 }}>
              <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", marginBottom: 10 }}>What the visit covers</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: T.ink, lineHeight: 1.7 }}>
                <li>Your goals, history, medications, and allergies</li>
                <li>Contraindication and risk screening for this category</li>
                <li>Lab review (existing labs or new orders if needed)</li>
                <li>All options — including non-prescription plans</li>
                <li>Whether any prescription therapy is medically appropriate</li>
              </ul>
            </div>
          </Card>
        ))}
      </div>
      <SafetyDisclaimer style={{ marginTop: 24 }} />
    </Section>
  );
}
