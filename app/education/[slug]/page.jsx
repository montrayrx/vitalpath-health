import { notFound } from "next/navigation";
import Link from "next/link";
import { T, ARTICLES, href, SITE_URL, SITE_NAME } from "@/lib/content";
import { Eyebrow, H1, H2, Sub, Section, Card, SafetyDisclaimer, Breadcrumbs, RelatedLinks, TexasAvailability, SoftCTA, LinkBtn, JsonLd, breadcrumbLd, faqLd } from "@/components/ui";
import FAQAccordion from "@/components/faq-accordion";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const a = ARTICLES.find((x) => x.slug === params.slug);
  if (!a) return {};
  const url = `/education/${a.slug}`;
  return {
    title: { absolute: `${a.seoTitle} | Liv 1 Healthcare` },
    description: a.meta,
    alternates: { canonical: url },
    openGraph: { title: a.seoTitle, description: a.meta, url, type: "article" },
    keywords: [a.keyword],
  };
}

export default function ArticlePage({ params }) {
  const a = ARTICLES.find((x) => x.slug === params.slug);
  if (!a) notFound();
  const url = `/education/${a.slug}`;
  const trail = [["/", "Home"], ["/education", "Education"], [null, a.h1]];
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.seoTitle,
    description: a.meta,
    mainEntityOfPage: SITE_URL + url,
    author: { "@type": "Organization", name: `${SITE_NAME} Editorial Team` },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    dateModified: "2026-07-01",
    reviewedBy: { "@type": "Person", name: "Monty McMinn", honorificSuffix: "PharmD", jobTitle: "Pharmacist" },
  };
  return (
    <Section style={{ maxWidth: 780 }}>
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd data={faqLd(a.faqs)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Education · {a.cluster}</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4.5vw,42px)" }}>{a.h1}</H1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", marginTop: 14, fontSize: 12.5, color: T.slate, alignItems: "center" }}>
        <span>By <b style={{ color: T.navy }}>Liv 1 Healthcare Editorial Team</b></span>
        <span>·</span>
        <span>Clinically reviewed by <b style={{ color: T.navy }}>Monty McMinn, PharmD</b></span>
        <span>·</span>
        <span>Last updated: July 2026</span>
        <span>·</span>
        <Link href="/editorial-standards" style={{ fontSize: 12.5, color: T.teal, textDecoration: "none" }}>How we review content</Link>
      </div>
      <div style={{ marginTop: 10, fontSize: 12.5, color: T.slate, lineHeight: 1.6, fontStyle: "italic" }}>
        Liv 1 Healthcare education is designed for general informational purposes and does not replace individualized medical advice, diagnosis, or treatment.
      </div>
      <Sub style={{ fontSize: 16.5 }}>{a.intro}</Sub>
      <SoftCTA />
      <Card pad={18} style={{ marginBottom: 22 }}>
        <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", marginBottom: 10 }}>In this article</div>
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: T.teal, lineHeight: 1.9 }}>
          {a.sections.map((s) => <li key={s.h}>{s.h}</li>)}
          <li>When to talk to a provider</li>
          <li>Frequently asked questions</li>
        </ol>
      </Card>
      {a.sections.map((s, i) => (
        <div key={s.h} style={{ marginBottom: 26 }}>
          <H2 style={{ fontSize: 25 }}>{s.h}</H2>
          {s.p.map((p, j) => <p key={j} style={{ fontSize: 15.5, color: T.ink, lineHeight: 1.75, margin: "12px 0 0" }}>{p}</p>)}
          {s.list && (
            <ul style={{ margin: "12px 0 0", paddingLeft: 20, fontSize: 15, color: T.ink, lineHeight: 1.85 }}>
              {s.list.map((li) => <li key={li}>{li}</li>)}
            </ul>
          )}
          {i === 1 && <SoftCTA text="Wondering how this applies to your situation? A licensed clinician can review your history." />}
        </div>
      ))}
      <Card style={{ background: "#F3F7F9", border: "none" }}>
        <H2 style={{ fontSize: 23 }}>When to talk to a provider</H2>
        <p style={{ fontSize: 14.5, color: T.ink, lineHeight: 1.7, margin: "10px 0 0" }}>
          Education is not a diagnosis. If this topic connects to symptoms you&apos;re experiencing, medications you take, or decisions you&apos;re weighing, the next step is a conversation with a licensed clinician who can see your full picture — your history, medications, and labs. Prescription treatments are available only if a licensed provider determines they are medically appropriate after medical intake and consultation.
        </p>
      </Card>
      {a.texas && <TexasAvailability style={{ marginTop: 16 }} />}
      <SafetyDisclaimer style={{ marginTop: 20 }} />
      <div style={{ marginTop: 26 }}>
        <H2 style={{ fontSize: 25 }}>Frequently asked questions</H2>
        <div style={{ marginTop: 14 }}><FAQAccordion items={a.faqs} /></div>
      </div>
      {a.sources?.length > 0 && (
        <Card pad={18} style={{ marginTop: 22 }}>
          <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", marginBottom: 8 }}>Sources</div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: T.slate, lineHeight: 1.8 }}>
            {a.sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: T.teal }}>{src.label}</a>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <RelatedLinks items={[...a.related, ["education", "Education hub"], ["how", "How it works"], ["safety", "Safety & review"], ["pricing", "Pricing"]]} />
      <Card style={{ background: T.navy, border: "none", textAlign: "center", padding: "34px 24px", marginTop: 24 }}>
        <div className="vp-display" style={{ fontSize: 26, color: "#fff" }}>Ready for a real evaluation?</div>
        <p style={{ color: "#C6D4E2", fontSize: 14.5, margin: "10px auto 0", maxWidth: 480, lineHeight: 1.6 }}>Complete the eligibility check and meet a licensed clinician — treatment is considered only if it&apos;s medically appropriate for you.</p>
        <div style={{ marginTop: 18 }}><LinkBtn href="/eligibility" kind="accent">Start eligibility check</LinkBtn></div>
      </Card>
    </Section>
  );
}
