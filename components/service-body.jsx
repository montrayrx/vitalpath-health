/* Shared body for Texas service pages (server component) */
import { T, SERVICE_PAGES, href, SITE_URL, SITE_NAME } from "@/lib/content";
import { Eyebrow, H1, Sub, H2, Section, Card, PathwayRail, SafetyDisclaimer, Breadcrumbs, RelatedLinks, TexasAvailability, SoftCTA, LinkBtn, JsonLd, breadcrumbLd, faqLd } from "@/components/ui";
import FAQAccordion from "@/components/faq-accordion";

export default function ServiceBody({ id }) {
  const d = SERVICE_PAGES[id];
  const trail = id === "texas"
    ? [["/", "Home"], [null, "Texas"]]
    : [["/", "Home"], ["/texas", "Texas"], [null, d.h1]];
  const businessLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: SITE_NAME,
    url: SITE_URL + d.route,
    description: d.meta,
    areaServed: { "@type": "State", name: "Texas" },
    // Placeholder: add NAP, geo, priceRange, and sameAs before launch.
  };
  return (
    <Section style={{ maxWidth: 860 }}>
      <JsonLd data={businessLd} />
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd data={faqLd(d.faqs)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Texas care · {d.keyword}</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4.5vw,44px)" }}>{d.h1}</H1>
      <Sub>{d.intro}</Sub>
      <SoftCTA />
      <Card>
        <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 12 }}>What the evaluation covers</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14.5, color: T.ink, lineHeight: 1.8 }}>
          {d.covers.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </Card>
      <Card style={{ marginTop: 16, padding: "24px 22px 18px" }}>
        <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", marginBottom: 16 }}>How it works</div>
        <PathwayRail compact />
      </Card>
      <TexasAvailability style={{ marginTop: 16 }} />
      <div style={{ marginTop: 24 }}>
        <H2 style={{ fontSize: 26 }}>Frequently asked questions</H2>
        <div style={{ marginTop: 14 }}><FAQAccordion items={d.faqs} /></div>
      </div>
      <SafetyDisclaimer style={{ marginTop: 22 }} />
      <RelatedLinks items={d.related} />
      <div style={{ marginTop: 26, textAlign: "center" }}>
        <LinkBtn href="/eligibility" kind="accent">Start eligibility check</LinkBtn>
      </div>
    </Section>
  );
}
