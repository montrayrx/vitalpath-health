import Link from "next/link";
import { T, CLUSTERS, FEATURED, href } from "@/lib/content";
import { Eyebrow, H1, H2, Sub, Section, Card, Chip, LinkBtn, Breadcrumbs, TexasAvailability, JsonLd, breadcrumbLd } from "@/components/ui";

export const metadata = {
  title: { absolute: "Metabolic Health, Longevity, Weight Management & Peptide Education | VitalPath Health" },
  description: "Clear, cautious education on metabolic health, medical weight management, longevity care, compounded medications, and provider-guided peptide evaluations for adults in Texas.",
  alternates: { canonical: "/education" },
  openGraph: { title: "Learn Before You Start | VitalPath Health Education", description: "Evidence-aware education on metabolic health, weight management, longevity, compounded medications, and provider-guided care.", url: "/education" },
};

const trail = [["/", "Home"], [null, "Education"]];

export default function EducationHub() {
  return (
    <div>
      <JsonLd data={breadcrumbLd(trail)} />
      <Section wide style={{ paddingBottom: 24 }}>
        <Breadcrumbs trail={trail} />
        <div style={{ maxWidth: 720 }}>
          <Eyebrow>Education hub · Texas-first metabolic wellness</Eyebrow>
          <H1>Learn before you start.</H1>
          <Sub>Evidence-aware education on metabolic health, weight management, longevity, compounded medications, and provider-guided care. Written to inform, not to sell.</Sub>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <LinkBtn href="/eligibility" kind="accent">Start eligibility check</LinkBtn>
            <LinkBtn href="#topics" kind="ghost">Browse education</LinkBtn>
          </div>
        </div>
      </Section>
      <Section wide style={{ paddingTop: 8 }}>
        <Eyebrow>Featured guides</Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14, marginTop: 14 }}>
          {FEATURED.map(([id, t, d]) => (
            <Card key={t} style={{ display: "flex", flexDirection: "column", gap: 8, opacity: id ? 1 : 0.65 }}>
              <div><Chip tone={id ? "teal" : "neutral"}>{id ? "Guide" : "Planned"}</Chip></div>
              <div className="vp-display" style={{ fontSize: 20, color: T.navy, lineHeight: 1.2 }}>
                {id ? <Link href={href(id)} style={{ color: T.navy, textDecoration: "none" }}>{t}</Link> : t}
              </div>
              <div style={{ fontSize: 13.5, color: T.slate, lineHeight: 1.55, flex: 1 }}>{d}</div>
              {id && <div><LinkBtn href={href(id)} kind="text" small>Read →</LinkBtn></div>}
            </Card>
          ))}
        </div>
      </Section>
      <Section wide id="topics" style={{ paddingTop: 20 }}>
        <Eyebrow>Topic clusters</Eyebrow>
        <H2>Browse by topic</H2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginTop: 20 }}>
          {CLUSTERS.map((c) => (
            <Card key={c.name}>
              <div className="vp-mono" style={{ fontSize: 10.5, color: T.teal, textTransform: "uppercase", marginBottom: 12 }}>{c.name}</div>
              <div style={{ display: "grid", gap: 4 }}>
                {c.items.map(([id, t]) => id ? (
                  <Link key={t} href={href(id)} style={{ padding: "6px 0", fontSize: 14, color: T.navy, fontWeight: 600, display: "flex", gap: 8, textDecoration: "none" }}>
                    <span style={{ color: T.teal }}>→</span> {t}
                  </Link>
                ) : (
                  <div key={t} style={{ padding: "6px 0", fontSize: 14, color: T.slate, display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ opacity: .5 }}>○</span> {t} <Chip>Planned</Chip>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
      <Section style={{ paddingTop: 12 }}>
        <Card style={{ background: T.tealTint, border: "1px solid #CBE4DE" }}>
          <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 10 }}>Medical review</div>
          <p style={{ margin: 0, fontSize: 15, color: T.ink, lineHeight: 1.7 }}>
            Education is not a diagnosis. Prescription treatments are available only if a licensed provider determines they are medically appropriate after medical intake and consultation.
          </p>
        </Card>
        <TexasAvailability style={{ marginTop: 16 }} />
      </Section>
    </div>
  );
}
