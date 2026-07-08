import Link from "next/link";
import { T, CATEGORIES } from "@/lib/content";
import { Eyebrow, H1, H2, Sub, Card, Chip, Section, LinkBtn, PathwayRail, SafetyDisclaimer } from "@/components/ui";
import FAQAccordion from "@/components/faq-accordion";
import { FAQ_ITEMS } from "@/lib/content";

export const metadata = {
  title: "Liv 1 Healthcare | Provider-Guided Metabolic Wellness Telehealth in Texas",
  description: "Provider-guided metabolic wellness and peptide-related care for Texas adults. Intake, licensed clinician televisit, and a personalized plan if treatment is medically appropriate.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Liv 1 Healthcare | Provider-Guided Metabolic Wellness Telehealth in Texas",
    description: "Complete an intake, meet with a licensed clinician, and receive a personalized care plan if treatment is medically appropriate.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <div>
      <Section wide style={{ paddingTop: 64, paddingBottom: 30 }}>
        <div style={{ maxWidth: 780 }}>
          <Eyebrow>Texas-first cash-pay telehealth · Licensed provider review</Eyebrow>
          <H1>Provider-guided metabolic wellness and peptide-related care, <em style={{ color: T.teal }}>from home.</em></H1>
          <Sub>Complete an intake, meet with a licensed clinician, and receive a personalized care plan if treatment is medically appropriate. No automatic prescriptions — every plan starts with a real medical review. Currently serving adults in Texas.</Sub>
          <div style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap", alignItems: "center" }}>
            <LinkBtn href="/eligibility" kind="accent">Start eligibility check</LinkBtn>
            <LinkBtn href="/how-it-works" kind="ghost">How it works</LinkBtn>
            <LinkBtn href="/education" kind="text">Browse education →</LinkBtn>
          </div>
        </div>
        <Card style={{ marginTop: 44, padding: "28px 26px 22px" }}>
          <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", marginBottom: 18 }}>Your care pathway</div>
          <PathwayRail />
        </Card>
      </Section>

      <Section wide style={{ paddingTop: 0, paddingBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          {[
            ["Licensed provider review", "Independent clinicians make every medical decision."],
            ["Transparent cash-pay pricing", "Know the cost of each step before you commit."],
            ["Licensed pharmacy fulfillment", "Prescriptions, if issued, go to a licensed compounding pharmacy."],
            ["Follow-up support", "Check-ins, messaging, and plan adjustments over time."],
          ].map(([t, d]) => (
            <Card key={t} pad={18}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: T.navy }}>{t}</div>
              <div style={{ fontSize: 13, color: T.slate, marginTop: 6, lineHeight: 1.5 }}>{d}</div>
            </Card>
          ))}
        </div>
      </Section>

      <Section wide>
        <Eyebrow>Care categories — not a product catalog</Eyebrow>
        <H2>Choose an area of care. Your provider chooses the plan.</H2>
        <Sub>Browsing a category never commits you to a treatment. It simply tells your clinician what you&apos;d like to discuss.</Sub>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14, marginTop: 28 }}>
          {CATEGORIES.map((c) => (
            <Card key={c.id} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div><Chip tone="teal">{c.tag}</Chip></div>
              <div className="vp-display" style={{ fontSize: 23, color: T.navy }}>{c.name}</div>
              <div style={{ fontSize: 14, color: T.slate, lineHeight: 1.6, flex: 1 }}>{c.desc}</div>
              <div><LinkBtn href="/care-categories" kind="text" small>Learn more →</LinkBtn></div>
            </Card>
          ))}
          <Card style={{ background: T.navy, border: "none", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
            <div className="vp-display" style={{ fontSize: 23, color: "#fff" }}>Not sure where to start?</div>
            <div style={{ fontSize: 14, color: "#C6D4E2", lineHeight: 1.6 }}>The eligibility check takes about 3 minutes and routes you to the right visit type.</div>
            <div><LinkBtn href="/eligibility" kind="accent" small>Start eligibility check</LinkBtn></div>
          </Card>
        </div>
      </Section>

      <Section wide style={{ paddingTop: 8 }}>
        <Card style={{ padding: "36px 30px", background: "#FDFEFE" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28, alignItems: "center" }}>
            <div>
              <Eyebrow>Safety first</Eyebrow>
              <H2>No automatic prescriptions. No one-size-fits-all protocols.</H2>
              <Sub style={{ fontSize: 15.5 }}>Every patient completes a medical intake and a telehealth consultation before any prescription decision. Providers can and do decline treatment when it isn&apos;t appropriate — and will tell you why.</Sub>
              <div style={{ marginTop: 18 }}>
                <LinkBtn href="/safety" kind="ghost" small>Read our safety & review standards</LinkBtn>
              </div>
            </div>
            <SafetyDisclaimer />
          </div>
        </Card>
      </Section>

      <Section>
        <Eyebrow>Common questions</Eyebrow>
        <H2>Honest answers before you begin</H2>
        <div style={{ marginTop: 24 }}>
          <FAQAccordion items={FAQ_ITEMS} limit={3} />
        </div>
        <div style={{ marginTop: 16 }}>
          <LinkBtn href="/faq" kind="text">See all FAQs →</LinkBtn>
        </div>
      </Section>

      <Section style={{ paddingBottom: 72 }}>
        <Card style={{ background: T.navy, border: "none", textAlign: "center", padding: "48px 28px" }}>
          <div className="vp-display" style={{ fontSize: "clamp(26px, 4vw, 36px)", color: "#fff" }}>Start with a conversation, not a cart.</div>
          <p style={{ color: "#C6D4E2", maxWidth: 560, margin: "14px auto 0", fontSize: 15.5, lineHeight: 1.6 }}>Check your eligibility, share your history, and meet a licensed clinician who will build a plan around you — if care is medically appropriate.</p>
          <div style={{ marginTop: 24 }}>
            <LinkBtn href="/eligibility" kind="accent">Start eligibility check</LinkBtn>
          </div>
        </Card>
      </Section>
    </div>
  );
}
